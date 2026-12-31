import { Router } from "express";
import { Booking } from "../models/Booking";
import { requireAuth } from "../middleware/auth";

const router = Router();

const PHONE_REGEX = /^\+?[0-9\s\-()]{7,18}$/;

function isValidPhone(phone: string): boolean {
  if (!PHONE_REGEX.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

// Public: Create booking from website
router.post("/", async (req, res) => {
  try {
    const {
      destinations,
      tourDate,
      timeSlot,
      adults,
      children,
      pickupLocation,
      fullName,
      phone,
      email,
      notes,
      estimatedTotal,
    } = req.body;

    if (!Array.isArray(destinations) || destinations.length === 0) {
      res.status(400).json({ message: "At least one destination is required." });
      return;
    }
    if (!tourDate) {
      res.status(400).json({ message: "Tour date is required." });
      return;
    }
    if (!fullName || String(fullName).trim().length < 2) {
      res.status(400).json({ message: "Full name must be at least 2 characters." });
      return;
    }
    if (!phone || !isValidPhone(String(phone))) {
      res.status(400).json({ message: "Please provide a valid phone number (7–15 digits)." });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      res.status(400).json({ message: "Please provide a valid email address." });
      return;
    }

    const created = await Booking.create({
      destinations,
      tourDate,
      timeSlot: timeSlot || "Morning (7:30 AM)",
      adults: Number(adults) || 1,
      children: Number(children) || 0,
      pickupLocation: pickupLocation || "Nuwara Eliya",
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : "",
      notes: notes ? String(notes).trim() : "",
      estimatedTotal: Number(estimatedTotal) || 0,
      status: "pending",
    });

    res.status(201).json(created);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to save booking";
    res.status(400).json({ message: msg });
  }
});

// Admin: List all bookings
router.get("/", requireAuth, async (_req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

// Admin: Update booking pricing, GST, destinations, or status
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const allowed: Record<string, unknown> = {};
    if (req.body.status) allowed.status = req.body.status;
    if (Array.isArray(req.body.destinations)) allowed.destinations = req.body.destinations;
    if (typeof req.body.extraFee === "number") allowed.extraFee = req.body.extraFee;
    if (typeof req.body.gstRate === "number") allowed.gstRate = req.body.gstRate;
    if (typeof req.body.subtotal === "number") allowed.subtotal = req.body.subtotal;
    if (typeof req.body.gstAmount === "number") allowed.gstAmount = req.body.gstAmount;
    if (typeof req.body.estimatedTotal === "number") allowed.estimatedTotal = req.body.estimatedTotal;

    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      allowed,
      { new: true, runValidators: true }
    );
    if (!updated) {
      res.status(404).json({ message: "Booking not found" });
      return;
    }
    res.json(updated);
  } catch {
    res.status(400).json({ message: "Failed to update booking" });
  }
});

// Admin: Delete booking
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const deleted = await Booking.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ message: "Booking not found" });
      return;
    }
    res.json({ message: "Booking deleted" });
  } catch {
    res.status(400).json({ message: "Failed to delete booking" });
  }
});

export default router;
