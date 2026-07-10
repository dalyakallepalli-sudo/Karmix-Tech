import { Router } from "express";
import authRoutes from "./authRoutes";
import userRoutes from "./userRoutes";
import resumeRoutes from "./resumeRoutes";
import coverLetterRoutes from "./coverLetterRoutes";
import adminRoutes from "./adminRoutes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/resume", resumeRoutes);
router.use("/cover-letter", coverLetterRoutes);
router.use("/admin", adminRoutes);

router.get("/health", (_req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

export default router;
