import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployerProfile extends Document {
  userId: mongoose.Types.ObjectId;
  companyName: string;
  ownerName: string;
  businessCategory: string;
  gstNumber?: string;
  address?: string;
  photos: string[];
  ratings: {
    average: number;
    count: number;
  };
  stats: {
    completedJobs: number;
    cancelledJobs: number;
  };
  verificationStatus: {
    status: 'none' | 'pending' | 'verified';
  };
  createdAt: Date;
  updatedAt: Date;
}

const EmployerProfileSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    companyName: { type: String, required: true, trim: true },
    ownerName: { type: String, required: true, trim: true },
    businessCategory: { type: String, required: true, trim: true },
    gstNumber: { type: String, trim: true },
    address: String,
    photos: { type: [String], default: [] },
    ratings: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    stats: {
      completedJobs: { type: Number, default: 0 },
      cancelledJobs: { type: Number, default: 0 },
    },
    verificationStatus: {
      status: { type: String, enum: ['none', 'pending', 'verified'], default: 'none' },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IEmployerProfile>('EmployerProfile', EmployerProfileSchema);
