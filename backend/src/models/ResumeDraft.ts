import mongoose, { Document, Schema } from 'mongoose';

export interface IResumeDraft extends Document {
  user: mongoose.Types.ObjectId;
  templatePreference: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone?: string;
    location?: string;
    summary?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
  education: Array<{
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startDate?: string;
    endDate?: string;
    grade?: string;
  }>;
  skills: string[];
  projects: Array<{
    title: string;
    description: string;
    techStack?: string[];
    link?: string;
  }>;
  experience: Array<{
    company: string;
    role: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    description?: string;
  }>;
  achievements: Array<{
    title: string;
    issuer?: string;
    date?: string;
    description?: string;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const ResumeDraftSchema = new Schema<IResumeDraft>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    templatePreference: {
      type: String,
      default: 'modern'
    },
    personalInfo: {
      fullName: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      summary: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      portfolio: { type: String, default: '' }
    },
    education: [
      {
        institution: String,
        degree: String,
        fieldOfStudy: String,
        startDate: String,
        endDate: String,
        grade: String
      }
    ],
    skills: [{ type: String, trim: true }],
    projects: [
      {
        title: String,
        description: String,
        techStack: [String],
        link: String
      }
    ],
    experience: [
      {
        company: String,
        role: String,
        location: String,
        startDate: String,
        endDate: String,
        description: String
      }
    ],
    achievements: [
      {
        title: String,
        issuer: String,
        date: String,
        description: String
      }
    ]
  },
  {
    timestamps: true
  }
);

export const ResumeDraft = mongoose.model<IResumeDraft>('ResumeDraft', ResumeDraftSchema);
