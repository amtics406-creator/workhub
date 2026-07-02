import mongoose, { Schema, Document } from 'mongoose';

export interface IApplicant {
  workerId: mongoose.Types.ObjectId;
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: Date;
}

export interface IJob extends Document {
  title: string;
  description: string;
  employerId: mongoose.Types.ObjectId;
  category: string;
  skillsRequired: string[];
  location: {
    type: string;
    coordinates: number[]; // [longitude, latitude]
  };
  address: string;
  budget: {
    min: number;
    max: number;
    type: 'hourly' | 'fixed';
  };
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  applicants: IApplicant[];
  hiredWorkerId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicantSchema = new Schema<IApplicant>({
  workerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  appliedAt: { type: Date, default: Date.now },
});

const JobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    employerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: String, required: true, index: true },
    skillsRequired: [{ type: String }],
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }, // [longitude, latitude]
    },
    address: { type: String, required: true },
    budget: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
      type: { type: String, enum: ['hourly', 'fixed'], required: true },
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'completed', 'cancelled'],
      default: 'open',
      index: true,
    },
    applicants: [ApplicantSchema],
    hiredWorkerId: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// 2dsphere index for geolocation-based job searches
JobSchema.index({ location: '2dsphere' });

export default mongoose.model<IJob>('Job', JobSchema);
