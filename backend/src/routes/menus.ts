import { Router } from "express";
import { Menu } from "../models/Menu";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const menus = await Menu.find().sort({ location: 1 });
    res.json(menus);
  } catch {
    res.status(500).json({ message: "Failed to fetch menus" });
  }
});

router.put("/:location", requireAuth, async (req, res) => {
  try {
    const { location } = req.params;
    if (location !== "header" && location !== "footer") {
      res.status(400).json({ message: "Location must be 'header' or 'footer'" });
      return;
    }
    const updated = await Menu.findOneAndUpdate(
      { location },
      { name: req.body.name || `${location} Menu`, location, items: req.body.items || [] },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(updated);
  } catch {
    res.status(400).json({ message: "Failed to update menu" });
  }
});

export default router;
