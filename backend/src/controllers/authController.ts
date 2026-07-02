import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';
import WorkerProfile from '../models/WorkerProfile';
import EmployerProfile from '../models/EmployerProfile';
import AuditLog from '../models/AuditLog';
import { AppError } from '../utils/AppError';
import logger from '../utils/logger';

const signAccessToken = (user: IUser): string => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET || 'super_secret_access_token_key_12345',
    { expiresIn: process.env.JWT_ACCESS_EXPIRATION || '15m' }
  );
};

const signRefreshToken = (user: IUser): string => {
  return jwt.sign(
    { id: user._id },
    process.env.JWT_REFRESH_SECRET || 'super_secret_refresh_token_key_67890',
    { expiresIn: process.env.JWT_REFRESH_EXPIRATION || '7d' }
  );
};

export const register = async (req: Request, res: Response, next: NextFunction) => {
  const { email, phone, password, role, languagePreference, name, companyName, ownerName, businessCategory } = req.body;

  try {
    // Check if user already exists
    if (email) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return next(new AppError('User with this email already exists', 400));
      }
    }
    if (phone) {
      const existingUser = await User.findOne({ phone });
      if (existingUser) {
        return next(new AppError('User with this phone number already exists', 400));
      }
    }

    // Create user
    const newUser = new User({
      email,
      phone,
      password,
      role,
      languagePreference: languagePreference || 'en',
    });

    await newUser.save();

    // Create corresponding profile
    if (role === 'worker') {
      const newWorkerProfile = new WorkerProfile({
        userId: newUser._id,
        name: name || 'Worker',
      });
      await newWorkerProfile.save();
    } else if (role === 'employer') {
      const newEmployerProfile = new EmployerProfile({
        userId: newUser._id,
        companyName: companyName || 'Company',
        ownerName: ownerName || 'Owner',
        businessCategory: businessCategory || 'Other',
      });
      await newEmployerProfile.save();
    }

    // Generate tokens
    const accessToken = signAccessToken(newUser);
    const refreshToken = signRefreshToken(newUser);

    // Save refresh token to user array
    newUser.refreshTokens.push(refreshToken);
    await newUser.save();

    // Create audit log
    await AuditLog.create({
      userId: newUser._id,
      action: 'REGISTER',
      details: `User registered successfully with role: ${role}`,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    // Send response with HTTP-only cookie for refresh token
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(201).json({
      status: 'success',
      data: {
        user: {
          id: newUser._id,
          email: newUser.email,
          phone: newUser.phone,
          role: newUser.role,
          languagePreference: newUser.languagePreference,
        },
        accessToken,
      },
    });
  } catch (err: any) {
    logger.error('Registration failed:', err);
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, phone, password } = req.body;

  try {
    // Find user and select password
    const query = email ? { email } : { phone };
    const user = await User.findOne(query).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Incorrect credentials', 401));
    }

    if (user.status === 'suspended') {
      return next(new AppError('Your account has been suspended', 403));
    }

    // Generate tokens
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    // Save refresh token
    user.refreshTokens.push(refreshToken);
    await user.save();

    // Create audit log
    await AuditLog.create({
      userId: user._id,
      action: 'LOGIN',
      details: 'User logged in successfully',
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    // Set cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      status: 'success',
      data: {
        user: {
          id: user._id,
          email: user.email,
          phone: user.phone,
          role: user.role,
          languagePreference: user.languagePreference,
        },
        accessToken,
      },
    });
  } catch (err: any) {
    logger.error('Login failed:', err);
    next(err);
  }
};

export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  const tokenFromCookie = req.cookies?.refreshToken;
  const tokenFromBody = req.body.refreshToken;
  const oldRefreshToken = tokenFromCookie || tokenFromBody;

  if (!oldRefreshToken) {
    return next(new AppError('Refresh token is required', 400));
  }

  try {
    // Verify refresh token
    const decoded = jwt.verify(
      oldRefreshToken,
      process.env.JWT_REFRESH_SECRET || 'super_secret_refresh_token_key_67890'
    ) as { id: string };

    const user = await User.findById(decoded.id);

    if (!user || !user.refreshTokens.includes(oldRefreshToken)) {
      return next(new AppError('Invalid refresh token', 401));
    }

    // Generate new tokens (token rotation)
    const newAccessToken = signAccessToken(user);
    const newRefreshToken = signRefreshToken(user);

    // Rotate refresh tokens in database
    user.refreshTokens = user.refreshTokens.filter(t => t !== oldRefreshToken);
    user.refreshTokens.push(newRefreshToken);
    await user.save();

    // Set new cookie
    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      status: 'success',
      data: {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      },
    });
  } catch (err: any) {
    logger.error('Refresh token verification failed:', err);
    next(new AppError('Invalid or expired refresh token', 401));
  }
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  const oldRefreshToken = req.cookies?.refreshToken || req.body.refreshToken;

  if (!oldRefreshToken) {
    return res.status(200).json({ status: 'success', message: 'Logged out' });
  }

  try {
    const decoded = jwt.verify(
      oldRefreshToken,
      process.env.JWT_REFRESH_SECRET || 'super_secret_refresh_token_key_67890'
    ) as { id: string };

    const user = await User.findById(decoded.id);

    if (user) {
      user.refreshTokens = user.refreshTokens.filter(t => t !== oldRefreshToken);
      await user.save();
    }

    res.clearCookie('refreshToken');
    return res.status(200).json({
      status: 'success',
      message: 'Logged out successfully',
    });
  } catch (err) {
    res.clearCookie('refreshToken');
    return res.status(200).json({
      status: 'success',
      message: 'Logged out',
    });
  }
};
