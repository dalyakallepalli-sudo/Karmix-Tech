import { Schema, model, Document, Types } from "mongoose";

interface IEducation {
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
}

interface IExperience {
  company: string;
  role: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  bullets: string[];
}

interface IProject {
  name: string;
  description?: string;
  techStack: string[];
  link?: string;
  bullets: string[];
}

interface ICertificate {
  name: string;
  issuer?: string;
  date?: string;
}

export interface IProfile extends Document {
  user: Types.ObjectId;
  phone?: string;
  address?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  dateOfBirth?: string;
  professionalSummary?: string;
  skills: string[];
  education: IEducation[];
  experience: IExperience[];
  projects: IProject[];
  certificates: ICertificate[];
  achievements: string[];
  languages: string[];
  interests: string[];
}

const ProfileSchema = new Schema<IProfile>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    phone: String,
    address: String,
    linkedin: String,
    github: String,
    portfolio: String,
    dateOfBirth: String,
    professionalSummary: String,
    skills: { type: [String], default: [] },
    education: { type: Schema.Types.Mixed, default: [] },
    experience: { type: Schema.Types.Mixed, default: [] },
    projects: { type: Schema.Types.Mixed, default: [] },
    certificates: { type: Schema.Types.Mixed, default: [] },
    achievements: { type: [String], default: [] },
    languages: { type: [String], default: [] },
    interests: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default model<IProfile>("Profile", ProfileSchema);
