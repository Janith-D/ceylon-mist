import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/destinations";
import FeaturedDestinations from "@/components/FeaturedDestinations";
import GallerySection from "@/components/GallerySection";
import TeaTypesGradesSection from "@/components/TeaTypesGradesSection";
import ReviewsSection from "@/components/ReviewsSection";
import HeroSlider from "@/components/HeroSlider";
import FaqSection from "@/components/FaqSection";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* FULL-SCREEN ANIMATED HERO SLIDER */}
      <HeroSlider />

      {/* EXPERIENCE PILLARS */}
      <section id="highlights" className="py-20 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl bg-white p-8 border border-[#E6E1D8] shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2419] text-[#C2EA56] mb-5 shadow-sm">
                {/* Custom Steaming Ceylon Tea Cup & Leaf SVG */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7"
                >
                  <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                  <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                  <path d="M6 2c0 1.5 1.5 2 1.5 3.5" />
                  <path d="M10 2c0 1.5 1.5 2 1.5 3.5" />
                  <path d="M14 2c0 1.5 1.5 2 1.5 3.5" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F2419]">
                Working Tea Factories
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4C5B52]">
                Go behind the scenes at Pedro and Labookellie estates to witness
                orthodox rolling, fermentation, and private highland tea tastings.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 border border-[#E6E1D8] shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2419] text-[#C2EA56] mb-5 shadow-sm">
                {/* Custom Cascading Waterfall & Cliffs SVG */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7"
                >
                  <path d="M4 5h10c1.5 0 2.5 1 2.5 2.5V17" />
                  <path d="M7 5v12" />
                  <path d="M11 8v9" />
                  <path d="M14 11v6" />
                  <path d="M2 19c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0" />
                  <path d="M18 6l2 2-1 4" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F2419]">
                Majestic Waterfalls
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4C5B52]">
                Visit Ramboda Falls, St. Clair&apos;s, and Lover&apos;s Leap with
                guides who know the best scenic ridges and hidden photo trails.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 border border-[#E6E1D8] shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F2419] text-[#C2EA56] mb-5 shadow-sm">
                {/* Custom Private Tour Vehicle SVG */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7"
                >
                  <path d="M5 17H3a1 1 0 0 1-1-1v-4l2.5-5A2 2 0 0 1 6.3 6h9.4a2 2 0 0 1 1.8 1l2.5 5v4a1 1 0 0 1-1 1h-2" />
                  <circle cx="7" cy="17" r="2" />
                  <circle cx="17" cy="17" r="2" />
                  <path d="M9 17h6" />
                  <path d="M4 12h16" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F2419]">
                Tailored Private Transfers
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4C5B52]">
                Pickups from your Nuwara Eliya hotel, Nanu Oya railway station, or
                Kandy—customized in seconds and confirmed directly on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="py-20 lg:py-28 bg-white/75 border-y border-[#EAE5DC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
                Curated Itineraries
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#0F2419]">
                Signature Destinations
              </h2>
              <p className="mt-3 max-w-xl text-base text-[#4C5B52]">
                Select any estate or waterfall to explore its full itinerary, or
                combine multiple stops in a custom tour booking.
              </p>
            </div>

            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 rounded-full border border-[#0F2419] px-6 py-3 text-sm font-semibold text-[#0F2419] hover:bg-[#0F2419] hover:text-white transition-colors self-start md:self-auto"
            >
              View All 6 Destinations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <FeaturedDestinations />
        </div>
      </section>

      {/* TYPES & GRADES RING SHOWCASE */}
      <TeaTypesGradesSection />

      {/* STORY & TASTING SPLIT BANNER */}
      <section className="py-20 lg:py-28 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden rounded-3xl shadow-xl aspect-[4/3] bg-[#183526]">
              <img
                src="/images/tea-tasting.jpg"
                alt="Highland Ceylon tea tasting on a misty Nuwara Eliya veranda"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#0F2419]/85 backdrop-blur-md p-4 text-white border border-white/10">
                <p className="text-xs uppercase tracking-widest text-[#C2EA56]">
                  Highland Craftsmanship
                </p>
                <p className="font-serif text-lg mt-0.5">
                  From two leaves &amp; a bud to golden amber Pekoe
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
                Our Highland Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F2419] leading-tight">
                Unhurried Journeys Through Ceylon&apos;s Mist Country
              </h2>
              <p className="text-base leading-relaxed text-[#4C5B52]">
                Born in the misty valleys of Nuwara Eliya,{" "}
                <strong className="text-[#0F2419]">{SITE_CONFIG.brandName}</strong>{" "}
                connects travelers with authentic heritage tea factories, local
                estate storytellers, and awe-inspiring waterfalls—without rushed
                bus schedules.
              </p>
              <ul className="space-y-3 text-sm text-[#1A241E]">
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#C2EA56] shrink-0" />
                  Licensed local guides &amp; comfortable highland-ready vehicles
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#C2EA56] shrink-0" />
                  Flexible multi-destination routes tailored to your pace
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#C2EA56] shrink-0" />
                  Direct WhatsApp booking with transparent per-guest pricing
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#183526] transition-colors"
                >
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0F2419]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#0F2419] hover:border-[#0F2419] transition-colors"
                >
                  Customize a Tour
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <GallerySection />

      {/* REVIEWS SECTION */}
      <ReviewsSection />

      {/* FAQ SECTION */}
      <FaqSection />

      {/* FINAL WHATSAPP CTA */}
      <section className="relative py-20 bg-[#0F2419] text-white overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
            Ready to Explore?
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold">
            Plan Your Nuwara Eliya Journey Today
          </h2>
          <p className="mt-4 text-base text-white/80 max-w-2xl mx-auto">
            Select your favorite tea factories and waterfalls, pick your date,
            and send your booking directly to our highland team on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2EA56] px-8 py-4 text-sm font-semibold text-[#0F2419] hover:bg-[#C2EA56] transition-colors"
            >
              Start Tour Booking
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
