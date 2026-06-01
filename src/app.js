import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Import routes
import noticeRoutes from './routes/notic.js';
import galleryRoutes from "./routes/gallary.js";
import newsRoutes from "./routes/news.js";
import adminAuthRoutes from "./routes/adminAuth.js";

dotenv.config();

const app = express();

const allowedOrigins = [
	process.env.FRONTEND_URL,
	"http://localhost:5173",
	"http://127.0.0.1:5173",
].filter(Boolean);

app.use(cors({
	origin: (origin, callback) => {
		if (!origin || allowedOrigins.includes(origin)) {
			callback(null, true);
			return;
		}
		callback(new Error("Not allowed by CORS"));
	},
	credentials: true,
}));
app.use(express.json());

app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/notice", noticeRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/news", newsRoutes);

export default app;