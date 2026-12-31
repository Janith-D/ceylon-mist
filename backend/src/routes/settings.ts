import { Router } from "express";
import { SiteSettings } from "../models/SiteSettings";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    let settings = await SiteSettings.findOne({ key: "global" });
    if (!settings) {
      settings = await SiteSettings.create({ key: "global" });
    }
    res.json(settings);
  } catch {
    res.status(500).json({ message: "Failed to load site settings" });
  }
});

router.put("/", requireAuth, async (req, res) => {
  try {
    const updated = await SiteSettings.findOneAndUpdate(
      { key: "global" },
      { ...req.body, key: "global" },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(updated);
  } catch {
    res.status(400).json({ message: "Failed to update site settings" });
  }
});

export default router;
