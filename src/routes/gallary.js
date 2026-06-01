import express from "express";
import upload from "../middleware/upload.js";
import {
  createGalleryImage,
  getGallery,
  deleteGalleryImage,
} from "../controllers/gallary.js";
import { requireAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

router.get("/", getGallery);
router.post("/", requireAdmin, upload.single("image"), createGalleryImage);
router.delete("/:id", requireAdmin, deleteGalleryImage);

export default router;

