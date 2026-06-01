import express from "express";
import {
  getNotices,
  getNotice,
  createNotice,
  updateNotice,
  deleteNotice
} from "../controllers/notic.js";
import { requireAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

router.get("/", getNotices);
router.get("/:id", getNotice);
router.post("/", requireAdmin, createNotice);
router.put("/:id", requireAdmin, updateNotice);
router.delete("/:id", requireAdmin, deleteNotice);

export default router;