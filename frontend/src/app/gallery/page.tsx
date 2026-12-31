import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GallerySection from "@/components/GallerySection";

export const metadata: Metadata = {
  title: "Gallery | Prem City Tour | Nuwara Eliya",
  description:
    "Browse photography from Nuwara Eliya's tea factories, emerald plantations, and cascading waterfalls.",
};

export default function GalleryPage() {
  return (
    <div className="bg-transparent min-h-screen">
      {/* Page Hero */}
      <section className="relative bg-[#0F2419] pt-36 pb-20 text-white overflow-hidden">
        <img
          src="/images/hero-nuwara-eliya.jpg"
          alt="Nuwara Eliya tea plantations and mist"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2419]/80 via-[#0F2419]/75 to-[#0F2419]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
            Prem City Tour • Nuwara Eliya
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Highland Photo Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            Explore moments captured across Nuwara Eliya&apos;s historic tea
            factories, misty mountain ridges, and waterfalls. Click any photo
            to view it full screen.
          </p>
        </div>
      </section>

      {/* Gallery Grid + Lightbox */}
      <GallerySection />

      {/* CTA */}
      <section className="py-16 bg-[#0F2419] text-white text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
            Ready to See These Views in Person?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/75">
            Build your custom tea factory and waterfall itinerary and send it
            directly to our team on WhatsApp.
          </p>
          <Link
            href="/booking"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C2EA56] px-8 py-3.5 text-sm font-semibold text-[#0F2419] hover:opacity-90 transition-opacity"
          >
            Book a Tour Now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
