import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DestinationsExplorer from "@/components/DestinationsExplorer";

export const metadata: Metadata = {
  title: "Destinations | Prem City Tour | Nuwara Eliya",
  description:
    "Explore Nuwara Eliya's finest tea factories, plantations, and waterfalls including Pedro Tea Estate, Ramboda Falls, St. Clair's Falls, and Lover's Leap.",
};

export default function DestinationsPage() {
  return (
    <div className="bg-transparent min-h-screen">
      {/* Page Hero */}
      <section className="relative bg-[#0F2419] pt-36 pb-20 text-white overflow-hidden">
        <img
          src="/images/st-clairs-falls.jpg"
          alt="St. Clair's Falls in Sri Lanka highlands"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2419]/80 via-[#0F2419]/70 to-[#0F2419]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
            Nuwara Eliya Highland Trails
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Tea Factories &amp; Waterfalls
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            Browse our curated destinations across Nuwara Eliya, Talawakele,
            and Ramboda Pass. Click any destination to explore its itinerary or
            book directly via WhatsApp.
          </p>
        </div>
      </section>

      {/* Explorer */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DestinationsExplorer />

          {/* Custom Multi-Stop Banner */}
          <div className="mt-16 rounded-3xl bg-[#0F2419] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2EA56]">
                Custom Highland Route
              </span>
              <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-semibold">
                Want to Combine Multiple Tea Estates &amp; Waterfalls?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/75 max-w-2xl">
                Our booking builder lets you select multiple destinations in one
                itinerary and send your custom plan straight to WhatsApp.
              </p>
            </div>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#C2EA56] px-7 py-3.5 text-sm font-semibold text-[#0F2419] hover:bg-[#C2EA56] transition-colors shrink-0"
            >
              Build Custom Tour
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
