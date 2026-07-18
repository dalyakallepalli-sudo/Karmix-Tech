import { z } from "zod";

export const generateResumeSchema = z.object({
  personalInfo: z.object({
    fullName: z.string().min(1),
    email: z.string().email(),
    phone: z.string().optional(),
    address: z.string().optional(),
    linkedin: z.string().optional(),
    github: z.string().optional(),
    portfolio: z.string().optional(),
  }),
  education: z.array(z.record(z.any())).default([]),
  experience: z.array(z.record(z.any())).default([]),
  projects: z.array(z.record(z.any())).default([]),
  skills: z.array(z.string()).default([]),
  achievements: z.array(z.string()).default([]),
  certificates: z.array(z.record(z.any())).default([]),
  languages: z.array(z.string()).default([]),
  targetRole: z.string().optional(),
  template: z
    .enum(["classic", "modern", "minimal", "professional", "corporate", "creative"])
    .default("modern"),
});

export const optimizeResumeSchema = z.object({
  resumeId: z.string().min(1),
  jobDescription: z.string().min(20, "Job description is too short"),
});

export const analyzeResumeSchema = z.object({
  resumeText: z.string().min(20, "Resume text is too short"),
  jobDescription: z.string().min(20, "Job description is too short"),
});

export const coverLetterSchema = z.object({
  resumeId: z.string().optional(),
  company: z.string().min(1),
  jobTitle: z.string().min(1),
  hiringManager: z.string().optional(),
  jobDescription: z.string().min(20),
  tone: z.enum(["professional", "formal", "friendly"]).default("professional"),
});
