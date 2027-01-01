import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import bcrypt from "bcryptjs";
import { env } from "./config/env";
import { connectDatabase } from "./config/db";
import { User } from "./models/User";
import authRoutes from "./routes/auth";
import mediaRoutes from "./routes/media";
import menuRoutes from "./routes/menus";
import settingsRoutes from "./routes/settings";
import dashboardRoutes from "./routes/dashboard";
import bookingRoutes from "./routes/bookings";
import reviewRoutes from "./routes/reviews";
import { createCrudRouter } from "./routes/crudFactory";
import { Page } from "./models/Page";
import { Destination } from "./models/Destination";
import { TeaGrade } from "./models/TeaGrade";
import { HomeSlide } from "./models/HomeSlide";
import { Faq } from "./models/Faq";
import { SeoConfig } from "./models/SeoConfig";
import { GalleryItem } from "./models/GalleryItem";


const app = express();
app.set("trust proxy", 1);

// Security Middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(
  cors({
    origin: env.corsOrigins,
    credentials: true,
  })
);
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Prem City Tour CMS API", env: env.nodeEnv });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/pages", createCrudRouter(Page, { slug: 1 }));
app.use("/api/destinations", createCrudRouter(Destination, { createdAt: 1 }));
app.use("/api/tea-grades", createCrudRouter(TeaGrade, { order: 1 }));
app.use("/api/home-slides", createCrudRouter(HomeSlide, { order: 1 }));
app.use("/api/faqs", createCrudRouter(Faq, { order: 1 }));
app.use("/api/seo", createCrudRouter(SeoConfig, { route: 1 }));
app.use("/api/gallery", createCrudRouter(GalleryItem, { order: 1, createdAt: -1 }));
app.use("/api/media", mediaRoutes);
app.use("/api/menus", menuRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ message: "API endpoint not found" });
});

connectDatabase()
  .then(async () => {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const passwordHash = await bcrypt.hash(env.adminPassword, 12);
      await User.create({
        name: env.adminName,
        email: env.adminEmail,
        passwordHash,
        role: "admin",
      });
      console.log(`Bootstrapped default admin user: ${env.adminEmail}`);
    }
    app.listen(env.port, () => {
      console.log(`Prem City Tour Backend API running on http://localhost:${env.port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  });
