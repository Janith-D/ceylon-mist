import mongoose, { Schema, Document } from "mongoose";

export interface IDestination extends Document {
  slug: string;
  name: string;
  tagline: string;
  category: "Tea Factory" | "Waterfall" | "Tea & Waterfall Combo";
  location: string;
  altitude: string;
  duration: string;
  bestTime: string;
  pricePerPerson: number;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  highlights: string[];
  included: string[];
  itinerary: { time: string; title: string; detail: string }[];
  rating: number;
  reviewsCount: number;
  isPublished: boolean;
}

const DestinationSchema = new Schema<IDestination>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, required: true },
    category: {
      type: String,
      enum: ["Tea Factory", "Waterfall", "Tea & Waterfall Combo"],
      required: true,
    },
    location: { type: String, required: true },
    altitude: { type: String, default: "" },
    duration: { type: String, default: "" },
    bestTime: { type: String, default: "" },
    pricePerPerson: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    gallery: [{ type: String }],
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    highlights: [{ type: String }],
    included: [{ type: String }],
    itinerary: [
      {
        time: { type: String, required: true },
        title: { type: String, required: true },
        detail: { type: String, required: true },
      },
    ],
    rating: { type: Number, default: 4.9 },
    reviewsCount: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Destination = mongoose.model<IDestination>(
  "Destination",
  DestinationSchema
);
