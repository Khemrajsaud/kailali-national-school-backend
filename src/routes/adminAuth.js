import express from "express";
import rateLimit from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { adminTokenCookie, requireAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many login attempts. Try again later." },
});

const getAdminCredentials = () => {
  const username = process.env.ADMIN_USERNAME || "admin";
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const fallbackPassword = process.env.ADMIN_PASSWORD || "admin123";

  return { username, passwordHash, fallbackPassword };
};

const createToken = (payload) =>
  jwt.sign(payload, process.env.ADMIN_JWT_SECRET || "kailali-admin-secret", { expiresIn: "7d" });

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
});

router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { username, password } = req.body || {};
    const admin = getAdminCredentials();

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required." });
    }

    if (username !== admin.username) {
      return res.status(401).json({ message: "Invalid username or password." });
    }

    let passwordMatch = false;

    if (admin.passwordHash) {
      passwordMatch = await bcrypt.compare(password, admin.passwordHash);
    } else {
      passwordMatch = password === admin.fallbackPassword;
    }

    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid username or password." });
    }

    const token = createToken({ username: admin.username, role: "admin" });

    res.cookie(adminTokenCookie, token, cookieOptions());
    return res.json({
      message: "Login successful",
      admin: { username: admin.username, role: "admin" },
    });
  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({ message: "Unable to login right now." });
  }
});

router.get("/me", requireAdmin, (req, res) => {
  return res.json({ admin: req.admin });
});

router.post("/logout", (req, res) => {
  res.clearCookie(adminTokenCookie, { path: "/" });
  return res.json({ message: "Logged out" });
});

export default router;