import mongoose, { Schema, Document } from "mongoose";

export interface IMenuItem {
  label: string;
  href: string;
  order: number;
  isExternal: boolean;
}

export interface IMenu extends Document {
  name: string;
  location: "header" | "footer";
  items: IMenuItem[];
}

const MenuSchema = new Schema<IMenu>(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, enum: ["header", "footer"], required: true, unique: true },
    items: [
      {
        label: { type: String, required: true },
        href: { type: String, required: true },
        order: { type: Number, default: 0 },
        isExternal: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

export const Menu = mongoose.model<IMenu>("Menu", MenuSchema);
