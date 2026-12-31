import mongoose, { Schema, Document } from "mongoose";

export interface ITeaGrade extends Document {
  name: string;
  code: string;
  type: "Black Tea" | "Green Tea" | "White Tea" | "Oolong Tea";
  image: string;
  description: string;
  liquor: string;
  order: number;
  isActive: boolean;
}

const TeaGradeSchema = new Schema<ITeaGrade>(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["Black Tea", "Green Tea", "White Tea", "Oolong Tea"],
      required: true,
    },
    image: { type: String, required: true },
    description: { type: String, required: true },
    liquor: { type: String, default: "" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const TeaGrade = mongoose.model<ITeaGrade>("TeaGrade", TeaGradeSchema);
