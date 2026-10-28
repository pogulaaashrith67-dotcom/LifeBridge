export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface StudyTask {
  _id?: string;
  title: string;
  subject: string;
  topic?: string;
  dueDate?: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
}

export interface StudyPlan {
  _id: string;
  title: string;
  availableHoursPerWeek: number;
  subjects: { name: string; color?: string }[];
  tasks: StudyTask[];
  createdAt: string;
  updatedAt: string;
}

export interface ResumeDraft {
  _id: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface SavedOpportunity {
  _id: string;
  opportunityId: string;
  opportunityType: 'scholarship' | 'internship' | 'project';
  title: string;
  organization?: string;
  category?: string;
  deadline?: string;
  link?: string;
  meta?: Record<string, any>;
  savedDate: string;
}

export interface LegalDraft {
  _id: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface PublicReport {
  _id: string;
  referenceNumber: string;
  category: string;
  title: string;
  description: string;
  area: string;
  cityDistrict: string;
  coordinates?: { lat: number; lng: number };
  dateObserved: string;
  imageUrl?: string;
  status: 'Received by LifeBridge' | 'Under Review' | 'In Progress' | 'Resolved';
  statusHistory: Array<{
    status: string;
    timestamp: string;
    notes?: string;
  }>;
  visibilitySetting: 'public' | 'private';
  contactPhone?: string;
  contactEmail?: string;
  createdAt: string;
}

export interface Scholarship {
  id: string;
  title: string;
  organization: string;
  category: string;
  educationLevel: string;
  awardAmount: string;
  deadline: string;
  eligibility: string;
  documentsRequired: string[];
  applicationUrl: string;
  description: string;
}

export interface Internship {
  id: string;
  title: string;
  organization: string;
  field: string;
  location: string;
  workMode: string;
  stipend: string;
  duration: string;
  skillLevel: string;
  requiredSkills: string[];
  description: string;
  applicationUrl: string;
}
