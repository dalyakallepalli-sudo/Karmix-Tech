import { Router } from "express";
import {
  generateCoverLetter,
  listCoverLetters,
  deleteCoverLetter,
} from "../controllers/coverLetterController";
import { requireAuth } from "../middleware/auth";
import { aiLimiter } from "../middleware/rateLimiter";

const router = Router();

router.use(requireAuth);

router.post("/", aiLimiter, generateCoverLetter);
router.get("/", listCoverLetters);
router.delete("/:id", deleteCoverLetter);

export default router;
