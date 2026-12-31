import mongoose, { Schema, Document } from "mongoose";

export interface IGalleryItem extends Document {
  title: string;
  location: string;
  description: string;
  image: string;
  order: number;
  isPublished: boolean;
}

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    image: { type: String, required: true },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const GalleryItem = mongoose.model<IGalleryItem>(
  "GalleryItem",
  GalleryItemSchema
);
