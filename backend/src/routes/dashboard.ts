import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { Page } from "../models/Page";
import { Destination } from "../models/Destination";
import { TeaGrade } from "../models/TeaGrade";
import { HomeSlide } from "../models/HomeSlide";
import { Faq } from "../models/Faq";
import { Media } from "../models/Media";
import { SeoConfig } from "../models/SeoConfig";
import { Booking } from "../models/Booking";
import { Review } from "../models/Review";
import { GalleryItem } from "../models/GalleryItem";

const router = Router();

router.get("/stats", requireAuth, async (_req, res) => {
  try {
    const [pages, destinations, homeSlides, faqs, media, seo, bookings, reviews, gallery] =
      await Promise.all([
        Page.countDocuments(),
        Destination.countDocuments(),
        HomeSlide.countDocuments(),
        Faq.countDocuments(),
        Media.countDocuments(),
        SeoConfig.countDocuments(),
        Booking.countDocuments(),
        Review.countDocuments(),
        GalleryItem.countDocuments(),
      ]);

    res.json({
      pages,
      destinations,
      homeSlides,
      faqs,
      media,
      seo,
      bookings,
      reviews,
      gallery,
    });
  } catch {
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
});

export default router;
