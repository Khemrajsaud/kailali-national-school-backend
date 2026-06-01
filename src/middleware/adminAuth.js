import jwt from "jsonwebtoken";

const TOKEN_NAME = "admin_token";

const readCookie = (cookieHeader = "", name) => {
  const cookies = cookieHeader.split(";").map((entry) => entry.trim());
  const match = cookies.find((entry) => entry.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
};

export const requireAdmin = (req, res, next) => {
  const token = readCookie(req.headers.cookie || "", TOKEN_NAME);

  if (!token) {
    return res.status(401).json({ message: "Admin login required" });
  }

  try {
    req.admin = jwt.verify(token, process.env.ADMIN_JWT_SECRET || "kailali-admin-secret");
    return next();
  } catch {
    return res.status(401).json({ message: "Session expired. Please login again." });
  }
};

export const adminTokenCookie = TOKEN_NAME;