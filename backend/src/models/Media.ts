import mongoose, { Schema, Document } from "mongoose";

export interface IMedia extends Document {
  title: string;
  altText: string;
  url: string;
  category: "Tea Estates" | "Waterfalls" | "Factory Heritage" | "Tasting & Mist" | "Tea Grades" | "Other";
  mimeType: string;
  size: number;
}

const MediaSchema = new Schema<IMedia>(
  {
    title: { type: String, required: true, trim: true },
    altText: { type: String, default: "" },
    url: { type: String, required: true },
    category: {
      type: String,
      enum: ["Tea Estates", "Waterfalls", "Factory Heritage", "Tasting & Mist", "Tea Grades", "Other"],
      default: "Other",
    },
    mimeType: { type: String, default: "image/jpeg" },
    size: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Media = mongoose.model<IMedia>("Media", MediaSchema);
