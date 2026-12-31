import { Suspense } from "react";
import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a Tour | Prem City Tour | Nuwara Eliya",
  description:
    "Select your Nuwara Eliya tea factory and waterfall destinations, choose your travel date, and send your booking directly via WhatsApp.",
};

export default function BookingPage() {
  return (
    <div className="bg-transparent min-h-screen">
      {/* Header */}
      <section className="relative bg-[#0F2419] pt-36 pb-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
            Instant WhatsApp Reservation
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Book Your Highland Journey
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/80">
            Select one or multiple Nuwara Eliya tea factories and waterfalls
            below. Your personalized itinerary will be sent straight to our
            team on WhatsApp.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white p-12 text-center border border-[#E6E1D8] text-[#4C5B52]">
                Loading tour booking builder...
              </div>
            }
          >
            <BookingForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
