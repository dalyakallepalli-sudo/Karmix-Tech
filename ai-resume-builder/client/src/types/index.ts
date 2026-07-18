export interface User {
  id: string;
  fullName: string;
  email: string;
  role: "user" | "admin";
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  bullets: string[];
}

export interface Project {
  name: string;
  description?: string;
  techStack: string[];
  link?: string;
  bullets: string[];
}

export interface Certificate {
  name: string;
  issuer?: string;
  date?: string;
}

export interface Profile {
  phone?: string;
  address?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  dateOfBirth?: string;
  professionalSummary?: string;
  skills: string[];
  education: Education[];
  experience: Experience[];
  projects: Project[];
  certificates: Certificate[];
  achievements: string[];
  languages: string[];
  interests: string[];
}

export type TemplateName = "classic" | "modern" | "minimal" | "professional" | "corporate" | "creative";

export interface ResumeContent {
  personalInfo?: {
    fullName?: string;
    email?: string;
    phone?: string;
    address?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
  summary?: string;
  experience?: Experience[];
  projects?: Project[];
  skills?: string[];
  achievements?: string[];
  education?: Education[];
  languages?: string[];
  certificates?: Certificate[];
}

export interface Resume {
  _id: string;
  title: string;
  template: TemplateName;
  content: ResumeContent;
  atsScore?: number;
  isAIGenerated: boolean;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface CoverLetter {
  _id: string;
  company: string;
  jobTitle: string;
  hiringManager?: string;
  tone: "professional" | "formal" | "friendly";
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ATSAnalysis {
  atsScore: number;
  keywordMatch: { matched: string[]; missing: string[]; matchPercentage: number };
  formattingIssues: string[];
  readabilityNotes: string[];
  grammarIssues: string[];
  lengthFeedback: string;
  actionVerbFeedback: string;
  achievementsFeedback: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}
