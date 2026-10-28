import mongoose, { Document, Schema } from 'mongoose';

export interface IStudyTask {
  _id?: mongoose.Types.ObjectId;
  title: string;
  subject: string;
  topic?: string;
  dueDate?: Date;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
}

export interface IStudyPlan extends Document {
  user: mongoose.Types.ObjectId;
  title: string;
  availableHoursPerWeek?: number;
  subjects: { name: string; color?: string }[];
  tasks: IStudyTask[];
  createdAt: Date;
  updatedAt: Date;
}

const StudyTaskSchema = new Schema<IStudyTask>({
  title: { type: String, required: true, trim: true },
  subject: { type: String, required: true, trim: true },
  topic: { type: String, trim: true },
  dueDate: { type: Date },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  completed: { type: Boolean, default: false }
});

const StudyPlanSchema = new Schema<IStudyPlan>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    availableHoursPerWeek: {
      type: Number,
      min: 1,
      max: 100,
      default: 15
    },
    subjects: [
      {
        name: { type: String, required: true },
        color: { type: String, default: '#0d9488' }
      }
    ],
    tasks: [StudyTaskSchema]
  },
  {
    timestamps: true
  }
);

export const StudyPlan = mongoose.model<IStudyPlan>('StudyPlan', StudyPlanSchema);
