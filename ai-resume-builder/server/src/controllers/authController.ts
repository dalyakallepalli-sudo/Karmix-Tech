import { Response, NextFunction } from "express";
import crypto from "crypto";
import User from "../models/User";
import Profile from "../models/Profile";
import { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from "../validators/authValidators";
import { signToken } from "../services/tokenService";
import { sendEmail, buildResetPasswordEmail } from "../services/emailService";
import { env } from "../config/env";
import { AppError } from "../middleware/errorHandler";
import { AuthRequest } from "../middleware/auth";

export const register = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(parsed.error.errors[0].message, 422);
    }
    const { fullName, email, password } = parsed.data;

    const existing = await User.findOne({ email });
    if (existing) throw new AppError("An account with this email already exists", 409);

    const user = await User.create({ fullName, email, password });
    await Profile.create({ user: user._id });

    const token = signToken(user._id.toString(), user.role);
    res.status(201).json({
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(parsed.error.errors[0].message, 422);
    }
    const { email, password } = parsed.data;

    const user = await User.findOne({ email }).select("+password");
    if (!user) throw new AppError("Invalid email or password", 401);

    const match = await user.comparePassword(password);
    if (!match) throw new AppError("Invalid email or password", 401);

    const token = signToken(user._id.toString(), user.role);
    res.json({
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

export const logout = async (_req: AuthRequest, res: Response) => {
  // Stateless JWT: logout is handled client-side by discarding the token.
  res.json({ message: "Logged out successfully" });
};

export const me = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) throw new AppError("User not found", 404);
    res.json({ user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

export const forgotPassword = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) throw new AppError(parsed.error.errors[0].message, 422);

    const user = await User.findOne({ email: parsed.data.email });
    // Always return a generic success message so this endpoint can't be used
    // to enumerate which emails have accounts.
    if (!user) {
      return res.json({ message: "If an account exists for that email, a reset link has been sent." });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = crypto.createHash("sha256").update(rawToken).digest("hex");
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    const resetUrl = `${env.clientUrl}/reset-password?token=${rawToken}`;
    await sendEmail({
      to: user.email,
      subject: "Reset your ResumeAI password",
      html: buildResetPasswordEmail(resetUrl),
    });

    res.json({ message: "If an account exists for that email, a reset link has been sent." });
  } catch (err) {
    next(err);
  }
};

export const resetPassword = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) throw new AppError(parsed.error.errors[0].message, 422);
    const { token, password } = parsed.data;

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    }).select("+password +resetPasswordToken +resetPasswordExpires");

    if (!user) throw new AppError("This reset link is invalid or has expired", 400);

    user.password = password; // pre-save hook hashes this
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: "Password reset successfully. You can now log in." });
  } catch (err) {
    next(err);
  }
};
