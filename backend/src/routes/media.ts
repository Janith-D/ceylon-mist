import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { Media } from "../models/Media";
import { requireAuth } from "../middleware/auth";
import { env } from "../config/env";

const router = Router();

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

function isR2Configured(): boolean {
  return Boolean(
    env.r2.accountId &&
      env.r2.accessKeyId &&
      env.r2.secretAccessKey &&
      env.r2.bucketName &&
      env.r2.publicUrl
  );
}

function getR2Client(): S3Client {
  return new S3Client({
    region: "auto",
    endpoint: `https://${env.r2.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: env.r2.accessKeyId,
      secretAccessKey: env.r2.secretAccessKey,
    },
  });
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

router.get("/", async (_req, res) => {
  try {
    const items = await Media.find().sort({ createdAt: -1 });
    res.json(items);
  } catch {
    res.status(500).json({ message: "Failed to fetch media library" });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    const item = await Media.create(req.body);
    res.status(201).json(item);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to create media";
    res.status(400).json({ message: msg });
  }
});

router.post("/upload", requireAuth, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ message: "No image file provided" });
      return;
    }

    const safeName = req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    const key = `media/${Date.now()}-${safeName}`;
    let fileUrl = "";

    if (isR2Configured()) {
      const s3 = getR2Client();
      await s3.send(
        new PutObjectCommand({
          Bucket: env.r2.bucketName,
          Key: key,
          Body: req.file.buffer,
          ContentType: req.file.mimetype,
        })
      );
      fileUrl = `${env.r2.publicUrl}/${key}`;
    } else {
      const localName = `${Date.now()}-${safeName}`;
      fs.writeFileSync(path.join(uploadDir, localName), req.file.buffer);
      fileUrl = `/uploads/${localName}`;
    }

    const item = await Media.create({
      title: req.body.title || req.file.originalname,
      altText: req.body.altText || req.file.originalname,
      url: fileUrl,
      category: req.body.category || "Other",
      mimeType: req.file.mimetype,
      size: req.file.size,
    });

    res.status(201).json(item);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Upload failed";
    res.status(400).json({ message: msg });
  }
});

router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const deleted = await Media.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ message: "Media not found" });
      return;
    }
    res.json({ message: "Media deleted" });
  } catch {
    res.status(400).json({ message: "Failed to delete media" });
  }
});

export default router;
