import { Response, NextFunction } from "express";
import Resume from "../models/Resume";
import ActivityLog from "../models/ActivityLog";
import { AuthRequest } from "../middleware/auth";
import { AppError } from "../middleware/errorHandler";
import { generateJSON } from "../services/aiService";
import { renderResumePDF } from "../services/pdfService";
import { renderResumeDOCX } from "../services/docxService";
import { buildResumeGenerationPrompt } from "../prompts/resumeGenerationPrompt";
import { buildATSAnalysisPrompt } from "../prompts/atsAnalysisPrompt";
import { buildResumeOptimizerPrompt } from "../prompts/resumeOptimizerPrompt";
import {
  generateResumeSchema,
  optimizeResumeSchema,
  analyzeResumeSchema,
} from "../validators/resumeValidators";

export const createResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { title, template, content } = req.body;
    if (!content) throw new AppError("Resume content is required", 422);
    const resume = await Resume.create({
      user: req.userId,
      title: title || "Untitled Resume",
      template: template || "modern",
      content,
    });
    res.status(201).json({ resume });
  } catch (err) {
    next(err);
  }
};

export const listResumes = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { search, page = "1", limit = "10" } = req.query as Record<string, string>;
    const query: Record<string, unknown> = { user: req.userId };
    if (search) query.title = { $regex: search, $options: "i" };

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(parseInt(limit, 10) || 10, 50);

    const [resumes, total] = await Promise.all([
      Resume.find(query)
        .sort({ updatedAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Resume.countDocuments(query),
    ]);

    res.json({ resumes, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (err) {
    next(err);
  }
};

export const getResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.userId });
    if (!resume) throw new AppError("Resume not found", 404);
    res.json({ resume });
  } catch (err) {
    next(err);
  }
};

export const updateResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { $set: req.body, $inc: { version: 1 } },
      { new: true, runValidators: true }
    );
    if (!resume) throw new AppError("Resume not found", 404);
    res.json({ resume });
  } catch (err) {
    next(err);
  }
};

export const deleteResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!resume) throw new AppError("Resume not found", 404);
    res.json({ message: "Resume deleted successfully" });
  } catch (err) {
    next(err);
  }
};

export const generateResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = generateResumeSchema.safeParse(req.body);
    if (!parsed.success) throw new AppError(parsed.error.errors[0].message, 422);
    const data = parsed.data;

    const prompt = buildResumeGenerationPrompt(data);
    const generated = await generateJSON<Record<string, unknown>>(prompt);

    const content = { personalInfo: data.personalInfo, ...generated };

    const resume = await Resume.create({
      user: req.userId,
      title: `${data.personalInfo.fullName} - ${data.targetRole || "Resume"}`,
      template: data.template,
      content,
      isAIGenerated: true,
    });

    await ActivityLog.create({ user: req.userId, action: "resume.generate", meta: { resumeId: resume._id } });

    res.status(201).json({ resume });
  } catch (err) {
    next(err);
  }
};

export const optimizeResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = optimizeResumeSchema.safeParse(req.body);
    if (!parsed.success) throw new AppError(parsed.error.errors[0].message, 422);
    const { resumeId, jobDescription } = parsed.data;

    const resume = await Resume.findOne({ _id: resumeId, user: req.userId });
    if (!resume) throw new AppError("Resume not found", 404);

    const prompt = buildResumeOptimizerPrompt({ resumeContent: resume.content, jobDescription });
    const optimization = await generateJSON<Record<string, unknown>>(prompt);

    await ActivityLog.create({ user: req.userId, action: "resume.optimize" });

    res.json({ optimization });
  } catch (err) {
    next(err);
  }
};

export const analyzeResume = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = analyzeResumeSchema.safeParse(req.body);
    if (!parsed.success) throw new AppError(parsed.error.errors[0].message, 422);
    const { resumeText, jobDescription } = parsed.data;

    const prompt = buildATSAnalysisPrompt({ resumeText, jobDescription });
    const analysis = await generateJSON<{ atsScore: number }>(prompt);

    await ActivityLog.create({ user: req.userId, action: "resume.analyze" });

    res.json({ analysis });
  } catch (err) {
    next(err);
  }
};

export const exportResumePDF = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.userId });
    if (!resume) throw new AppError("Resume not found", 404);

    const pdfBytes = await renderResumePDF(resume.content as any, resume.template);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${resume.title}.pdf"`);
    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    next(err);
  }
};

export const exportResumeDOCX = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.userId });
    if (!resume) throw new AppError("Resume not found", 404);

    const buffer = await renderResumeDOCX(resume.content as any, resume.template);
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    res.setHeader("Content-Disposition", `attachment; filename="${resume.title}.docx"`);
    res.send(buffer);
  } catch (err) {
    next(err);
  }
};
