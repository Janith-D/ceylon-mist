"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { TEA_GRADES } from "@/data/teaGrades";

const AUTO_SCROLL_MS = 3000; // 0.5 minutes (30 seconds)

export default function TeaTypesGradesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = TEA_GRADES.length;
  const activeTea = TEA_GRADES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SCROLL_MS);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Compute 7 visible ring slots on the left-hand arc (-3 .. 0 .. +3)
  const ringOffsets = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <section className="relative py-20 lg:py-28 bg-transparent overflow-hidden border-b border-[#EAE5DC]">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14 lg:mb-16">
          <span className="inline-block rounded-full bg-[#0F2419] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
            Ceylon Tea Craft
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#0F2419]">
            What Know About Tea
          </h2>
        </div>

        {/* Main Ring + Center Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT SIDE: Vertical Ring of Small Circles + Grade Description */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-row items-center gap-6 sm:gap-8">
            {/* Curved Ring Arc of Tea Circles */}
            <div className="relative flex flex-row flex-wrap sm:flex-nowrap sm:flex-col items-center justify-center gap-2 sm:gap-3 py-2 shrink-0 max-w-full">
              {/* Subtle curved ring track */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-1/2 top-4 bottom-4 w-24 -translate-x-1/2 rounded-full border-l-2 border-dashed border-[#C2EA56]/35 pointer-events-none"
              />

              {ringOffsets.map((offset) => {
                const idx = (activeIndex + offset + total) % total;
                const item = TEA_GRADES[idx];
                const isCenter = offset === 0;
                // Curve inward/outward like a ring arc on desktop
                const arcTranslate =
                  offset === 0
                    ? "sm:translate-x-5"
                    : Math.abs(offset) === 1
                      ? "sm:translate-x-2"
                      : Math.abs(offset) === 2
                        ? "sm:-translate-x-1"
                        : "sm:-translate-x-4";

                return (
                  <button
                    key={`${item.id}-${offset}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select ${item.name}`}
                    title={item.name}
                    className={`relative z-10 rounded-full transition-all duration-500 flex items-center justify-center bg-white ${arcTranslate} ${isCenter
                      ? "h-16 w-16 sm:h-20 sm:w-20 ring-2 ring-[#C2EA56] shadow-lg scale-110"
                      : Math.abs(offset) === 1
                        ? "h-12 w-12 sm:h-14 sm:w-14 opacity-85 hover:opacity-100 shadow-sm border border-[#E6E1D8] hover:scale-105"
                        : "h-10 w-10 sm:h-11 sm:w-11 opacity-55 hover:opacity-95 border border-[#E6E1D8] hidden sm:flex"
                      }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full rounded-full object-contain p-1"
                    />
                  </button>
                );
              })}
            </div>

            {/* Tea Grade Text Details (Left-hand info block like reference) */}
            <div className="text-center sm:text-left space-y-3 max-w-sm">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F2EFE9] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#C2EA56]">
                <span>{activeTea.type}</span>
                <span>•</span>
                <span>{activeTea.code}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-semibold uppercase tracking-wide text-[#0F2419] transition-all">
                {activeTea.name}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[#4C5B52]">
                {activeTea.description}
              </p>

              <p className="text-xs font-medium text-[#183526] pt-1">
                Liquor Profile:{" "}
                <span className="text-[#C2EA56] font-semibold">
                  {activeTea.liquor}
                </span>
              </p>

            </div>
          </div>

          {/* CENTER / RIGHT SPOTLIGHT: Large Active Tea Image */}
          <div className="lg:col-span-7 flex items-center justify-center relative py-4 sm:py-0">
            {/* Decorative soft circular ring halo behind the big image */}
            <div
              aria-hidden="true"
              className="absolute h-[260px] w-[260px] max-w-[82vw] max-h-[82vw] sm:h-[400px] sm:w-[400px] lg:h-[470px] lg:w-[470px] rounded-full border border-[#C2EA56]/25 bg-gradient-to-br from-[#FAF9F6] to-white shadow-inner"
            />
            <div
              aria-hidden="true"
              className="absolute h-[290px] w-[290px] max-w-[90vw] max-h-[90vw] sm:h-[440px] sm:w-[440px] lg:h-[520px] lg:w-[520px] rounded-full border border-dashed border-[#0F2419]/10"
            />

            <div
              key={activeTea.id}
              className="relative z-10 flex items-center justify-center h-[240px] w-[240px] max-w-[76vw] max-h-[76vw] sm:h-[380px] sm:w-[380px] lg:h-[450px] lg:w-[450px] transition-all duration-700 animate-[fadeIn_0.5s_ease-out]"
            >
              <img
                src={activeTea.image}
                alt={`${activeTea.name} — ${activeTea.type}`}
                className="h-full w-full object-contain drop-shadow-[0_22px_35px_rgba(15,36,25,0.18)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
