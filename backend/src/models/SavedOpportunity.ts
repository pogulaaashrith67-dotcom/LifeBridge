import mongoose, { Document, Schema } from 'mongoose';

export interface ISavedOpportunity extends Document {
  user: mongoose.Types.ObjectId;
  opportunityId: string;
  opportunityType: 'scholarship' | 'internship' | 'project';
  title: string;
  organization?: string;
  category?: string;
  deadline?: string;
  link?: string;
  meta?: Record<string, any>;
  savedDate: Date;
}

const SavedOpportunitySchema = new Schema<ISavedOpportunity>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    opportunityId: {
      type: String,
      required: true,
      trim: true
    },
    opportunityType: {
      type: String,
      enum: ['scholarship', 'internship', 'project'],
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    organization: {
      type: String,
      trim: true
    },
    category: {
      type: String,
      trim: true
    },
    deadline: {
      type: String,
      trim: true
    },
    link: {
      type: String,
      trim: true
    },
    meta: {
      type: Schema.Types.Mixed,
      default: {}
    },
    savedDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Compound index to prevent duplicate saves by the same user
SavedOpportunitySchema.index({ user: 1, opportunityId: 1, opportunityType: 1 }, { unique: true });

export const SavedOpportunity = mongoose.model<ISavedOpportunity>('SavedOpportunity', SavedOpportunitySchema);
