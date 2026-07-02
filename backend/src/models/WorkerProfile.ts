import mongoose, { Schema, Document } from 'mongoose';

interface IExperience {
  company?: string;
  role?: string;
  startDate?: Date;
  endDate?: Date;
  description?: string;
}

interface IEducation {
  institution?: string;
  degree?: string;
  yearOfCompletion?: number;
}

export interface ICertificate {
  title: string;
  fileUrl: string;
  status: 'pending' | 'verified' | 'rejected';
  verifiedBy?: mongoose.Types.ObjectId;
  verifiedAt?: Date;
}

export interface IWorkerProfile extends Document {
  userId: mongoose.Types.ObjectId;
  photo?: string;
  name: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  currentAddress?: string;
  location?: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  languages: string[];
  skills: string[];
  experience: IExperience[];
  education: IEducation[];
  certificates: ICertificate[];
  wage: {
    daily?: number;
    hourly?: number;
  };
  availability: boolean;
  portfolio: string[]; // Portfolio media URLs
  ratings: {
    average: number;
    count: number;
  };
  stats: {
    completedJobs: number;
    cancelledJobs: number;
  };
  verificationStatus: {
    policeVerified: boolean;
    idVerified: boolean;
    status: 'none' | 'pending' | 'verified';
  };
  createdAt: Date;
  updatedAt: Date;
}

const ExperienceSchema = new Schema({
  company: String,
  role: String,
  startDate: Date,
  endDate: Date,
  description: String,
});

const EducationSchema = new Schema({
  institution: String,
  degree: String,
  yearOfCompletion: Number,
});

const CertificateSchema = new Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  verifiedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  verifiedAt: Date,
});

const WorkerProfileSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    photo: String,
    name: { type: String, required: true, trim: true },
    age: Number,
    gender: { type: String, enum: ['male', 'female', 'other'] },
    currentAddress: String,
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
        default: [72.8777, 19.0760], // Default coordinates (e.g. Mumbai)
      },
    },
    languages: { type: [String], default: [] },
    skills: { type: [String], default: [], index: true },
    experience: { type: [ExperienceSchema], default: [] },
    education: { type: [EducationSchema], default: [] },
    certificates: { type: [CertificateSchema], default: [] },
    wage: {
      daily: { type: Number, default: 0 },
      hourly: { type: Number, default: 0 },
    },
    availability: { type: Boolean, default: true },
    portfolio: { type: [String], default: [] },
    ratings: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    stats: {
      completedJobs: { type: Number, default: 0 },
      cancelledJobs: { type: Number, default: 0 },
    },
    verificationStatus: {
      policeVerified: { type: Boolean, default: false },
      idVerified: { type: Boolean, default: false },
      status: { type: String, enum: ['none', 'pending', 'verified'], default: 'none' },
    },
  },
  {
    timestamps: true,
  }
);

// 2dsphere index for geolocation search
WorkerProfileSchema.index({ location: '2dsphere' });

export default mongoose.model<IWorkerProfile>('WorkerProfile', WorkerProfileSchema);
