import express from "express";
import {
  createNews,
  getAllNews,
  getNewsById,
  deleteNews,
  updateNews,
  incrementViewCount,
  upload,
} from "../controllers/news.js";
import { requireAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

router.get("/:id", getNewsById);
router.get("/", getAllNews);
router.post("/", requireAdmin, upload.single("image"), createNews);
router.put("/:id", requireAdmin, upload.single("image"), updateNews);
router.delete("/:id", requireAdmin, deleteNews);
router.patch("/:id/view", incrementViewCount);

export default router;
