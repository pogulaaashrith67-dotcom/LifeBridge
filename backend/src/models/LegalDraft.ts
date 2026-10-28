import mongoose, { Document, Schema } from 'mongoose';

export interface ILegalDraft extends Document {
  user: mongoose.Types.ObjectId;
  draftTitle: string;
  issueCategory: string;
  recipient: string;
  incidentDate?: string;
  referenceNumber?: string;
  description: string;
  previousActions?: string;
  desiredResolution?: string;
  checklist: string[];
  draftContent: string;
  createdAt: Date;
  updatedAt: Date;
}

const LegalDraftSchema = new Schema<ILegalDraft>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    draftTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    issueCategory: {
      type: String,
      required: true,
      trim: true
    },
    recipient: {
      type: String,
      required: true,
      trim: true
    },
    incidentDate: {
      type: String,
      trim: true
    },
    referenceNumber: {
      type: String,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    previousActions: {
      type: String,
      default: ''
    },
    desiredResolution: {
      type: String,
      default: ''
    },
    checklist: [{ type: String }],
    draftContent: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

export const LegalDraft = mongoose.model<ILegalDraft>('LegalDraft', LegalDraftSchema);
