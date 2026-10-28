import mongoose, { Document, Schema } from 'mongoose';

export interface IPublicReport extends Document {
  referenceNumber: string;
  user?: mongoose.Types.ObjectId;
  category: string;
  title: string;
  description: string;
  area: string;
  cityDistrict: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  dateObserved: Date;
  imageUrl?: string;
  status: 'Received by LifeBridge' | 'Under Review' | 'In Progress' | 'Resolved';
  statusHistory: Array<{
    status: string;
    timestamp: Date;
    notes?: string;
  }>;
  visibilitySetting: 'public' | 'private';
  contactPhone?: string;
  contactEmail?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PublicReportSchema = new Schema<IPublicReport>(
  {
    referenceNumber: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      index: true
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Pothole or Damaged Road',
        'Broken Streetlight',
        'Garbage Accumulation',
        'Drainage or Sewage Problem',
        'Water Leakage',
        'Damaged Footpath',
        'Other Public Problem'
      ]
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    description: {
      type: String,
      required: true,
      maxlength: 2000
    },
    area: {
      type: String,
      required: true,
      trim: true
    },
    cityDistrict: {
      type: String,
      required: true,
      trim: true
    },
    coordinates: {
      lat: Number,
      lng: Number
    },
    dateObserved: {
      type: Date,
      default: Date.now
    },
    imageUrl: {
      type: String
    },
    status: {
      type: String,
      enum: ['Received by LifeBridge', 'Under Review', 'In Progress', 'Resolved'],
      default: 'Received by LifeBridge'
    },
    statusHistory: [
      {
        status: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        notes: { type: String }
      }
    ],
    visibilitySetting: {
      type: String,
      enum: ['public', 'private'],
      default: 'public'
    },
    // Sensitive contact information is strictly private and never leaked in public queries
    contactPhone: {
      type: String,
      trim: true,
      select: false
    },
    contactEmail: {
      type: String,
      trim: true,
      select: false
    }
  },
  {
    timestamps: true
  }
);

export const PublicReport = mongoose.model<IPublicReport>('PublicReport', PublicReportSchema);
