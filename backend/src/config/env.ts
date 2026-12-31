import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || "development",
  mongodbUri:
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ceylon_mist_cms",
  jwtSecret:
    process.env.JWT_SECRET || "fallback_dev_secret_please_change_in_env",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  corsOrigins: (process.env.CORS_ORIGIN || "http://localhost:3000,http://localhost:5173")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  adminName: process.env.ADMIN_NAME || "Highland Admin",
  adminEmail: process.env.ADMIN_EMAIL || "admin@ceylonmist.lk",
  adminPassword: process.env.ADMIN_PASSWORD || "ChangeMe123!",
  r2: {
    accountId: process.env.R2_ACCOUNT_ID || "",
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
    bucketName: process.env.R2_BUCKET_NAME || "",
    publicUrl: (process.env.R2_PUBLIC_URL || "").replace(/\/+$/, ""),
  },
};
