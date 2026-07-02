import { Request, Response, NextFunction } from 'express';
import Job from '../models/Job';
import { AppError } from '../utils/AppError';
import mongoose from 'mongoose';

// Create a new job (Employer only)
export const createJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user?.role !== 'employer') {
      return next(new AppError('Only employers can post jobs', 403));
    }

    const { title, description, category, skillsRequired, longitude, latitude, address, budgetMin, budgetMax, budgetType } = req.body;

    const newJob = await Job.create({
      title,
      description,
      employerId: req.user.id,
      category,
      skillsRequired,
      location: {
        type: 'Point',
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      address,
      budget: {
        min: parseFloat(budgetMin),
        max: parseFloat(budgetMax),
        type: budgetType,
      },
    });

    res.status(201).json({
      status: 'success',
      data: {
        job: newJob,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get jobs with advanced querying and geolocation filtering
export const getJobs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { 
      category, 
      search, 
      minBudget, 
      maxBudget, 
      status = 'open',
      longitude,
      latitude,
      maxDistance = 50 // Default 50km
    } = req.query;

    const query: any = { status };

    if (category) query.category = category;
    
    // Text search on title and description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (minBudget || maxBudget) {
      query['budget.min'] = {};
      if (minBudget) query['budget.min'].$gte = Number(minBudget);
      if (maxBudget) query['budget.min'].$lte = Number(maxBudget);
    }

    // Geolocation Search
    if (longitude && latitude) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude as string), parseFloat(latitude as string)],
          },
          $maxDistance: Number(maxDistance) * 1000, // convert km to meters
        },
      };
    }

    const jobs = await Job.find(query)
      .populate('employerId', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      results: jobs.length,
      data: {
        jobs,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single job details
export const getJobById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('employerId', 'name email phone')
      .populate('applicants.workerId', 'name email phone profileImage'); // Include applicant details if authorized

    if (!job) {
      return next(new AppError('Job not found', 404));
    }

    // Privacy check: Hide applicants from non-employers/admins unless they are the ones who applied
    if (req.user?.role === 'worker') {
      const hasApplied = job.applicants.some(app => app.workerId._id.toString() === req.user?.id);
      if (!hasApplied) {
        job.applicants = []; // Hide applicants list from general workers
      } else {
        job.applicants = job.applicants.filter(app => app.workerId._id.toString() === req.user?.id);
      }
    }

    res.status(200).json({
      status: 'success',
      data: {
        job,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Apply for a job (Worker only)
export const applyForJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user?.role !== 'worker') {
      return next(new AppError('Only workers can apply for jobs', 403));
    }

    const job = await Job.findById(req.params.id);

    if (!job) {
      return next(new AppError('Job not found', 404));
    }

    if (job.status !== 'open') {
      return next(new AppError('This job is no longer accepting applications', 400));
    }

    const alreadyApplied = job.applicants.find(
      app => app.workerId.toString() === req.user?.id
    );

    if (alreadyApplied) {
      return next(new AppError('You have already applied for this job', 400));
    }

    job.applicants.push({
      workerId: new mongoose.Types.ObjectId(req.user.id),
      status: 'pending',
      appliedAt: new Date(),
    });

    await job.save();

    res.status(200).json({
      status: 'success',
      message: 'Application submitted successfully',
      data: {
        job,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update job status / Accept applicant (Employer only)
export const updateJobStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) return next(new AppError('Job not found', 404));

    if (job.employerId.toString() !== req.user?.id && req.user?.role !== 'admin') {
      return next(new AppError('Not authorized to update this job', 403));
    }

    const { status, hiredWorkerId } = req.body;

    if (status) job.status = status;
    
    if (hiredWorkerId) {
      job.hiredWorkerId = hiredWorkerId;
      job.status = 'in-progress';
      
      // Update applicant status
      const applicant = job.applicants.find(a => a.workerId.toString() === hiredWorkerId);
      if (applicant) applicant.status = 'accepted';
      
      // Reject others
      job.applicants.forEach(a => {
        if (a.workerId.toString() !== hiredWorkerId) {
          a.status = 'rejected';
        }
      });
    }

    await job.save();

    res.status(200).json({
      status: 'success',
      data: {
        job,
      },
    });
  } catch (error) {
    next(error);
  }
};
