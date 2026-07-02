import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import Job from '../models/Job';
import WorkerProfile from '../models/WorkerProfile';
import EmployerProfile from '../models/EmployerProfile';
import { AppError } from '../utils/AppError';

// Get Dashboard Statistics
export const getAdminStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const totalWorkers = await User.countDocuments({ role: 'worker' });
    const totalEmployers = await User.countDocuments({ role: 'employer' });
    const totalJobs = await Job.countDocuments();
    const activeJobs = await Job.countDocuments({ status: 'open' });
    const completedJobs = await Job.countDocuments({ status: 'completed' });

    res.status(200).json({
      status: 'success',
      data: {
        totalWorkers,
        totalEmployers,
        totalUsers: totalWorkers + totalEmployers,
        totalJobs,
        activeJobs,
        completedJobs
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get All Users
export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.find({ role: { $ne: 'admin' } })
      .select('-password -refreshTokens')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      data: {
        users
      }
    });
  } catch (error) {
    next(error);
  }
};

// Update User Status (Suspend / Active)
export const updateUserStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;
    const { status } = req.body;

    if (!['active', 'suspended'].includes(status)) {
      return next(new AppError('Invalid status value', 400));
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { status },
      { new: true, runValidators: true }
    ).select('-password -refreshTokens');

    if (!user) {
      return next(new AppError('User not found', 404));
    }

    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    });
  } catch (error) {
    next(error);
  }
};
