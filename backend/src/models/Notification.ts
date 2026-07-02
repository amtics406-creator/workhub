import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
  userId: mongoose.Types.ObjectId; // recipient
  title: string;
  message: string;
  type: 'job_application' | 'job_accepted' | 'job_rejected' | 'new_message' | 'system';
  link?: string; // e.g. /jobs/123
  isRead: boolean;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { 
      type: String, 
      enum: ['job_application', 'job_accepted', 'job_rejected', 'new_message', 'system'], 
      required: true 
    },
    link: { type: String },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<INotification>('Notification', NotificationSchema);
