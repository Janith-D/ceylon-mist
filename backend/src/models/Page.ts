import mongoose, { Schema, Document } from "mongoose";

export interface IPage extends Document {
  slug: string;
  title: string;
  subtitle: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  description: string;
  bodyContent: string;
  status: "published" | "draft";
  seoTitle?: string;
  seoDescription?: string;
}

const PageSchema = new Schema<IPage>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "" },
    heroTitle: { type: String, default: "" },
    heroSubtitle: { type: String, default: "" },
    heroImage: { type: String, default: "" },
    description: { type: String, default: "" },
    bodyContent: { type: String, default: "" },
    status: { type: String, enum: ["published", "draft"], default: "published" },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Page = mongoose.model<IPage>("Page", PageSchema);
