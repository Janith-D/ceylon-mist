import mongoose, { Schema, Document } from "mongoose";

export interface IBookingDestination {
  slug: string;
  name: string;
  pricePerPerson: number;
  qty?: number;
  unitPrice?: number;
}

export interface IBooking extends Document {
  destinations: IBookingDestination[];
  tourDate: string;
  timeSlot: string;
  adults: number;
  children: number;
  pickupLocation: string;
  fullName: string;
  phone: string;
  email: string;
  notes: string;
  extraFee: number;
  gstRate: number;
  subtotal: number;
  gstAmount: number;
  estimatedTotal: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
}

const BookingSchema = new Schema<IBooking>(
  {
    destinations: [
      {
        slug: { type: String, required: true },
        name: { type: String, required: true },
        pricePerPerson: { type: Number, required: true },
        qty: { type: Number },
        unitPrice: { type: Number },
      },
    ],
    tourDate: { type: String, required: true },
    timeSlot: { type: String, required: true },
    adults: { type: Number, required: true, min: 1 },
    children: { type: Number, default: 0, min: 0 },
    pickupLocation: { type: String, required: true },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    notes: { type: String, default: "" },
    extraFee: { type: Number, default: 0, min: 0 },
    gstRate: { type: Number, default: 10, min: 0 },
    subtotal: { type: Number, default: 0, min: 0 },
    gstAmount: { type: Number, default: 0, min: 0 },
    estimatedTotal: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const Booking = mongoose.model<IBooking>("Booking", BookingSchema);
