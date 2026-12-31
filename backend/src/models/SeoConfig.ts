import mongoose, { Schema, Document } from "mongoose";

export interface ISeoConfig extends Document {
  route: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
  robots: string;
}

const SeoConfigSchema = new Schema<ISeoConfig>(
  {
    route: { type: String, required: true, unique: true, trim: true },
    pageName: { type: String, required: true, trim: true },
    metaTitle: { type: String, required: true },
    metaDescription: { type: String, default: "" },
    keywords: { type: String, default: "" },
    ogTitle: { type: String, default: "" },
    ogDescription: { type: String, default: "" },
    ogImage: { type: String, default: "" },
    canonicalUrl: { type: String, default: "" },
    robots: { type: String, default: "index, follow" },
  },
  { timestamps: true }
);

export const SeoConfig = mongoose.model<ISeoConfig>("SeoConfig", SeoConfigSchema);
