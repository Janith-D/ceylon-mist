import { Suspense } from "react";
import type { Metadata } from "next";
import DestinationDetailClient from "@/components/DestinationDetailClient";

export const metadata: Metadata = {
  title: "Destination Details | Prem City Tour | Nuwara Eliya",
  description:
    "Explore itinerary, highlights, and WhatsApp tour booking for Nuwara Eliya tea factories and waterfalls.",
};

export default function DestinationSlugPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center pt-24 text-sm text-[#4C5B52]">
          Loading destination details...
        </div>
      }
    >
      <DestinationDetailClient />
    </Suspense>
  );
}
