import { Router } from "express";
import {
  createResume,
  listResumes,
  getResume,
  updateResume,
  deleteResume,
  generateResume,
  optimizeResume,
  analyzeResume,
  exportResumePDF,
  exportResumeDOCX,
} from "../controllers/resumeController";
import { requireAuth } from "../middleware/auth";
import { aiLimiter } from "../middleware/rateLimiter";

const router = Router();

router.use(requireAuth);

router.post("/", createResume);
router.get("/", listResumes);
router.post("/generate", aiLimiter, generateResume);
router.post("/optimize", aiLimiter, optimizeResume);
router.post("/analyze", aiLimiter, analyzeResume);
router.get("/:id", getResume);
router.put("/:id", updateResume);
router.delete("/:id", deleteResume);
router.get("/:id/export/pdf", exportResumePDF);
router.get("/:id/export/docx", exportResumeDOCX);

export default router;
