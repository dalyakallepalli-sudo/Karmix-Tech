import { Response, NextFunction } from "express";
import CoverLetter from "../models/CoverLetter";
import Resume from "../models/Resume";
import ActivityLog from "../models/ActivityLog";
import { AuthRequest } from "../middleware/auth";
import { AppError } from "../middleware/errorHandler";
import { generateText } from "../services/aiService";
import { buildCoverLetterPrompt } from "../prompts/coverLetterPrompt";
import { coverLetterSchema } from "../validators/resumeValidators";

export const generateCoverLetter = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = coverLetterSchema.safeParse(req.body);
    if (!parsed.success) throw new AppError(parsed.error.errors[0].message, 422);
    const { resumeId, company, jobTitle, hiringManager, jobDescription, tone } = parsed.data;

    let resumeSummary = "";
    if (resumeId) {
      const resume = await Resume.findOne({ _id: resumeId, user: req.userId });
      if (resume) resumeSummary = JSON.stringify(resume.content);
    }
    if (!resumeSummary) {
      throw new AppError("A resume is required to generate a cover letter", 422);
    }

    const prompt = buildCoverLetterPrompt({
      resumeSummary,
      company,
      jobTitle,
      hiringManager,
      jobDescription,
      tone,
    });
    const content = await generateText(prompt);

    const coverLetter = await CoverLetter.create({
      user: req.userId,
      resume: resumeId,
      company,
      jobTitle,
      hiringManager,
      jobDescription,
      tone,
      content: content.trim(),
    });

    await ActivityLog.create({ user: req.userId, action: "coverletter.generate", meta: { coverLetterId: coverLetter._id } });

    res.status(201).json({ coverLetter });
  } catch (err) {
    next(err);
  }
};

export const listCoverLetters = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const coverLetters = await CoverLetter.find({ user: req.userId }).sort({ updatedAt: -1 });
    res.json({ coverLetters });
  } catch (err) {
    next(err);
  }
};

export const deleteCoverLetter = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const deleted = await CoverLetter.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!deleted) throw new AppError("Cover letter not found", 404);
    res.json({ message: "Cover letter deleted successfully" });
  } catch (err) {
    next(err);
  }
};
