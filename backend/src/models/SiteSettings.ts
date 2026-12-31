import mongoose, { Schema, Document } from "mongoose";

export interface ISiteSettings extends Document {
  key: string;
  brandName: string;
  brandSubtitle: string;
  region: string;
  whatsappNumber: string;
  displayPhone: string;
  email: string;
  address: string;
  hours: string;
  footerText: string;
  defaultCurrency: string;
  instagramUrl: string;
  facebookUrl: string;
  maintenanceMode: boolean;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, default: "global", unique: true },
    brandName: { type: String, default: "Prem City Tours" },
    brandSubtitle: { type: String, default: "Nuwaraeliya" },
    region: { type: String, default: "Nuwara Eliya, Sri Lanka" },
    whatsappNumber: { type: String, default: "94771234567" },
    displayPhone: { type: String, default: "+94 77 123 4567" },
    email: { type: String, default: "bookings@premcitytour.lk" },
    address: { type: String, default: "No. 42, Grand Hotel Road, Nuwara Eliya 22200, Sri Lanka" },
    hours: { type: String, default: "Daily: 6:30 AM – 7:30 PM (SLST)" },
    footerText: {
      type: String,
      default: "Curated private journeys through Nuwara Eliya's historic Ceylon tea factories and waterfalls.",
    },
    defaultCurrency: { type: String, default: "USD" },
    instagramUrl: { type: String, default: "" },
    facebookUrl: { type: String, default: "" },
    maintenanceMode: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const SiteSettings = mongoose.model<ISiteSettings>(
  "SiteSettings",
  SiteSettingsSchema
);
