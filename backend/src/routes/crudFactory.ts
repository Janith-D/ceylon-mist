import { Router } from "express";
import { Model } from "mongoose";
import { requireAuth } from "../middleware/auth";

export function createCrudRouter<T>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  model: Model<T, any, any, any>,
  sortField: Record<string, 1 | -1> = { createdAt: -1 }
): Router {
  const router = Router();

  // Public list
  router.get("/", async (_req, res) => {
    try {
      const items = await model.find().sort(sortField);
      res.json(items);
    } catch (err) {
      console.error("GET list error:", err);
      res.status(500).json({ message: "Failed to fetch records" });
    }
  });

  // Public single by id
  router.get("/:id", async (req, res) => {
    try {
      const item = await model.findById(req.params.id);
      if (!item) {
        res.status(404).json({ message: "Record not found" });
        return;
      }
      res.json(item);
    } catch {
      res.status(400).json({ message: "Invalid ID" });
    }
  });

  // Protected create
  router.post("/", requireAuth, async (req, res) => {
    try {
      const created = await model.create(req.body);
      res.status(201).json(created);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to create record";
      res.status(400).json({ message: msg });
    }
  });

  // Protected update
  router.put("/:id", requireAuth, async (req, res) => {
    try {
      const updated = await model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) {
        res.status(404).json({ message: "Record not found" });
        return;
      }
      res.json(updated);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to update record";
      res.status(400).json({ message: msg });
    }
  });

  // Protected delete
  router.delete("/:id", requireAuth, async (req, res) => {
    try {
      const deleted = await model.findByIdAndDelete(req.params.id);
      if (!deleted) {
        res.status(404).json({ message: "Record not found" });
        return;
      }
      res.json({ message: "Deleted successfully" });
    } catch {
      res.status(400).json({ message: "Failed to delete record" });
    }
  });

  return router;
}
