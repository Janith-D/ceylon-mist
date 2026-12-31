import { Router } from "express";
import { Review } from "../models/Review";
import { requireAuth } from "../middleware/auth";

const router = Router();

// Public: Get approved reviews only
router.get("/", async (_req, res) => {
  try {
    const reviews = await Review.find({ status: "approved" }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
});

// Public: Customer submits a review (pending approval)
router.post("/", async (req, res) => {
  try {
    const { name, origin, tour, rating, comment } = req.body;
    if (!name || String(name).trim().length < 2) {
      res.status(400).json({ message: "Name must be at least 2 characters." });
      return;
    }
    const numRating = Number(rating);
    if (!numRating || numRating < 1 || numRating > 5) {
      res.status(400).json({ message: "Rating must be between 1 and 5." });
      return;
    }
    if (!comment || String(comment).trim().length < 10) {
      res.status(400).json({ message: "Review comment must be at least 10 characters." });
      return;
    }

    const created = await Review.create({
      name: String(name).trim(),
      origin: origin ? String(origin).trim() : "Guest",
      tour: tour ? String(tour).trim() : "Nuwara Eliya Tour",
      rating: numRating,
      comment: String(comment).trim(),
      status: "pending",
    });

    res.status(201).json(created);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to submit review";
    res.status(400).json({ message: msg });
  }
});

// Admin: Get all reviews (pending, approved, rejected)
router.get("/admin", requireAuth, async (_req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
});

// Admin: Approve, reject, or reply to a review
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const update: Record<string, unknown> = {};
    if (req.body.status) update.status = req.body.status;
    if (typeof req.body.adminReply === "string") {
      update.adminReply = req.body.adminReply.trim();
      update.repliedAt = req.body.adminReply.trim() ? new Date() : undefined;
    }

    const updated = await Review.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      res.status(404).json({ message: "Review not found" });
      return;
    }
    res.json(updated);
  } catch {
    res.status(400).json({ message: "Failed to update review" });
  }
});

// Admin: Delete review
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const deleted = await Review.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ message: "Review not found" });
      return;
    }
    res.json({ message: "Review deleted" });
  } catch {
    res.status(400).json({ message: "Failed to delete review" });
  }
});

export default router;
