import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document {
  name: string;
  origin: string;
  tour: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  adminReply: string;
  repliedAt?: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    name: { type: String, required: true, trim: true },
    origin: { type: String, default: "Traveler", trim: true },
    tour: { type: String, default: "Nuwara Eliya Tour", trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    adminReply: { type: String, default: "" },
    repliedAt: { type: Date },
  },
  { timestamps: true }
);

export const Review = mongoose.model<IReview>("Review", ReviewSchema);
