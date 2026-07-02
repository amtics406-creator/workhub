import { Request, Response, NextFunction } from 'express';
import WorkerProfile from '../models/WorkerProfile';
import EmployerProfile from '../models/EmployerProfile';
import User from '../models/User';
import { AppError } from '../utils/AppError';
import cloudinary from '../config/cloudinary';

// Helper to upload buffer to cloudinary
const streamUpload = (buffer: Buffer): Promise<any> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'workhub_profiles' },
      (error, result) => {
        if (result) {
          resolve(result);
        } else {
          reject(error);
        }
      }
    );
    stream.end(buffer);
  });
};

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const role = req.user?.role;

    if (!userId || !role) {
      return next(new AppError('User not authenticated', 401));
    }

    const user = await User.findById(userId).select('-password -refreshTokens');
    if (!user) return next(new AppError('User not found', 404));

    let profile;
    if (role === 'worker') {
      profile = await WorkerProfile.findOne({ userId });
    } else if (role === 'employer') {
      profile = await EmployerProfile.findOne({ userId });
    }

    if (!profile && role !== 'admin') {
      return next(new AppError('Profile not found', 404));
    }

    res.status(200).json({
      status: 'success',
      data: {
        user,
        profile,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const role = req.user?.role;

    if (!userId || !role) {
      return next(new AppError('User not authenticated', 401));
    }

    // Handle Profile Image Upload
    let profileImageUrl;
    if (req.file) {
      const result = await streamUpload(req.file.buffer);
      profileImageUrl = result.secure_url;
    }

    const updateData = { ...req.body };
    if (profileImageUrl) {
      updateData.profileImage = profileImageUrl;
    }

    let updatedProfile;
    if (role === 'worker') {
      // For locations, we need to handle GeoJSON format if passed
      if (req.body.longitude && req.body.latitude) {
        updateData.location = {
          type: 'Point',
          coordinates: [parseFloat(req.body.longitude), parseFloat(req.body.latitude)],
        };
      }
      
      updatedProfile = await WorkerProfile.findOneAndUpdate(
        { userId },
        updateData,
        { new: true, runValidators: true }
      );
    } else if (role === 'employer') {
      updatedProfile = await EmployerProfile.findOneAndUpdate(
        { userId },
        updateData,
        { new: true, runValidators: true }
      );
    }

    res.status(200).json({
      status: 'success',
      data: {
        profile: updatedProfile,
      },
    });
  } catch (error) {
    next(error);
  }
};
