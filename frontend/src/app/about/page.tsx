import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, HeartHandshake, Leaf, Mountain } from "lucide-react";
import { SITE_CONFIG } from "@/data/destinations";

export const metadata: Metadata = {
  title: "About Us | Prem City Tour | Nuwara Eliya",
  description:
    "Meet the local highland guides behind Prem City Tour, curating authentic tea factory tours and waterfall journeys in Nuwara Eliya, Sri Lanka.",
};

export default function AboutPage() {
  return (
    <div className="bg-transparent min-h-screen">
      {/* Hero */}
      <section className="relative bg-[#0F2419] pt-36 pb-20 text-white overflow-hidden">
        <img
          src="/images/pedro-tea-factory.jpg"
          alt="Colonial tea factory in Nuwara Eliya"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2419]/80 via-[#0F2419]/75 to-[#0F2419]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
            Our Story &amp; Heritage
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Rooted in Nuwara Eliya&apos;s Tea Country
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            {SITE_CONFIG.brandName} was founded by highland locals who grew up
            surrounded by emerald tea ridges, colonial factory bells, and the
            distant roar of monsoon waterfalls.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
              Why We Started
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2419]">
              More Than Sightseeing—A Taste of Highland Living
            </h2>
            <p className="text-base leading-relaxed text-[#4C5B52]">
              Many visitors pass through Nuwara Eliya in a rush, seeing only a
              roadside viewpoint. We created {SITE_CONFIG.brandName} to slow
              things down: introducing guests to master tea-makers at 140-year-old
              factories, guiding them down quiet forest paths to Ramboda and
              Lover&apos;s Leap, and sharing stories of Ceylon&apos;s misty
              highlands.
            </p>
            <p className="text-base leading-relaxed text-[#4C5B52]">
              Every tour supports local highland drivers, estate guides, and
              sustainable community tourism across the Nuwara Eliya district.
            </p>
            <div className="pt-2">
              <Link
                href="/destinations"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#183526] transition-colors"
              >
                Explore Our Routes
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/ramboda-falls.jpg"
              alt="Ramboda Falls"
              className="rounded-2xl h-64 w-full object-cover shadow-md"
            />
            <img
              src="/images/tea-tasting.jpg"
              alt="Ceylon tea tasting"
              className="rounded-2xl h-64 w-full object-cover shadow-md mt-8"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white/75 border-y border-[#EAE5DC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
              What Sets Us Apart
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F2419]">
              The Prem City Tour Standard
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="rounded-2xl bg-[#FAF9F6] p-7 border border-[#E6E1D8]">
              <Leaf className="h-7 w-7 text-[#C2EA56] mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#0F2419]">
                Authentic Estates
              </h3>
              <p className="mt-2 text-sm text-[#4C5B52]">
                Direct partnerships with heritage working factories—never
                staged tourist traps.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] p-7 border border-[#E6E1D8]">
              <Mountain className="h-7 w-7 text-[#C2EA56] mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#0F2419]">
                Local Expertise
              </h3>
              <p className="mt-2 text-sm text-[#4C5B52]">
                Guides born in the central highlands who know every ridge,
                shortcut, and sunrise spot.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] p-7 border border-[#E6E1D8]">
              <HeartHandshake className="h-7 w-7 text-[#C2EA56] mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#0F2419]">
                Private &amp; Flexible
              </h3>
              <p className="mt-2 text-sm text-[#4C5B52]">
                Your pace, your stops, your camera time—with zero rushed group
                schedules.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] p-7 border border-[#E6E1D8]">
              <Award className="h-7 w-7 text-[#C2EA56] mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#0F2419]">
                Instant WhatsApp Care
              </h3>
              <p className="mt-2 text-sm text-[#4C5B52]">
                Direct communication from booking to drop-off with real-time
                highland support.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
