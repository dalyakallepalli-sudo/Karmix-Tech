import { Response, NextFunction } from "express";
import User from "../models/User";
import Resume from "../models/Resume";
import CoverLetter from "../models/CoverLetter";
import ActivityLog from "../models/ActivityLog";
import { AuthRequest } from "../middleware/auth";
import { AppError } from "../middleware/errorHandler";

export const getStats = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const [totalUsers, totalResumes, totalCoverLetters, aiRequests24h] = await Promise.all([
      User.countDocuments(),
      Resume.countDocuments(),
      CoverLetter.countDocuments(),
      ActivityLog.countDocuments({ createdAt: { $gte: since24h }, action: { $regex: "^resume\\.(generate|optimize|analyze)$|^coverletter\\.generate$" } }),
    ]);

    res.json({
      totalUsers,
      totalResumes,
      totalCoverLetters,
      aiRequests24h,
    });
  } catch (err) {
    next(err);
  }
};

export const listUsers = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { search, page = "1", limit = "20" } = req.query as Record<string, string>;
    const query: Record<string, unknown> = {};
    if (search) {
      query.$or = [{ fullName: { $regex: search, $options: "i" } }, { email: { $regex: search, $options: "i" } }];
    }
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(parseInt(limit, 10) || 20, 100);

    const [users, total] = await Promise.all([
      User.find(query)
        .select("-password")
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      User.countDocuments(query),
    ]);

    res.json({ users, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (err) {
    next(err);
  }
};

export const updateUserRole = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { role } = req.body;
    if (!["user", "admin"].includes(role)) throw new AppError("Invalid role", 422);

    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select("-password");
    if (!user) throw new AppError("User not found", 404);
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.params.id === req.userId) throw new AppError("You cannot delete your own account", 400);
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) throw new AppError("User not found", 404);
    await Promise.all([
      Resume.deleteMany({ user: user._id }),
      CoverLetter.deleteMany({ user: user._id }),
    ]);
    res.json({ message: "User and associated data deleted" });
  } catch (err) {
    next(err);
  }
};

export const listActivity = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { page = "1", limit = "50" } = req.query as Record<string, string>;
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(parseInt(limit, 10) || 50, 200);

    const [logs, total] = await Promise.all([
      ActivityLog.find()
        .populate("user", "fullName email")
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      ActivityLog.countDocuments(),
    ]);

    res.json({ logs, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (err) {
    next(err);
  }
};
