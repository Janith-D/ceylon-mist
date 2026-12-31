import mongoose, { Schema, Document } from "mongoose";

export interface IHomeSlide extends Document {
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
  order: number;
  isActive: boolean;
}

const HomeSlideSchema = new Schema<IHomeSlide>(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "" },
    badge: { type: String, default: "" },
    image: { type: String, required: true },
    ctaPrimaryText: { type: String, default: "Explore Destinations" },
    ctaPrimaryLink: { type: String, default: "/destinations" },
    ctaSecondaryText: { type: String, default: "Book via WhatsApp" },
    ctaSecondaryLink: { type: String, default: "/booking" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const HomeSlide = mongoose.model<IHomeSlide>("HomeSlide", HomeSlideSchema);
