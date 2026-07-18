import { Response, NextFunction } from "express";
import Profile from "../models/Profile";
import { AuthRequest } from "../middleware/auth";
import { AppError } from "../middleware/errorHandler";

export const getProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const profile = await Profile.findOne({ user: req.userId }).populate("user", "fullName email");
    if (!profile) throw new AppError("Profile not found", 404);
    res.json({ profile });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      { user: req.userId },
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ profile });
  } catch (err) {
    next(err);
  }
};
