"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Sparkles,
} from "lucide-react";

interface Slide {
  _id?: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
  order: number;
  isActive: boolean;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const DEFAULT_SLIDES: Slide[] = [
  {
    _id: "default-1",
    title: "Tea Factory & Waterfall Journey",
    subtitle:
      "Step inside 19th-century Ceylon tea factories, breathe in crisp mountain mist at 1,900 meters, and trek to Nuwara Eliya's most breathtaking highland waterfalls.",
    badge: "Nuwara Eliya • Little England of Sri Lanka",
    image: "/images/hero-nuwara-eliya.jpg",
    ctaPrimaryText: "Explore Destinations",
    ctaPrimaryLink: "/destinations",
    ctaSecondaryText: "Book via WhatsApp",
    ctaSecondaryLink: "/booking",
    order: 1,
    isActive: true,
  },
  {
    _id: "default-2",
    title: "Ramboda & St. Clair's Cascades",
    subtitle:
      "Witness Sri Lanka's most dramatic mountain waterfalls framed by cloud forest and emerald tea hills with private highland guides.",
    badge: "Highland Waterfall Trails",
    image: "/images/ramboda-falls.jpg",
    ctaPrimaryText: "View Waterfalls",
    ctaPrimaryLink: "/destinations",
    ctaSecondaryText: "Plan Custom Tour",
    ctaSecondaryLink: "/booking",
    order: 2,
    isActive: true,
  },
];

function resolveSlideImage(url: string): string {
  if (!url) return "/images/hero-nuwara-eliya.jpg";
  if (url.startsWith("/uploads/")) {
    return `${API_URL.replace("/api", "")}${url}`;
  }
  return url;
}

export default function HeroSlider() {
  const [slides, setSlides] = useState<Slide[]>(DEFAULT_SLIDES);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetch(`${API_URL}/home-slides`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: Slide[]) => {
        if (Array.isArray(data)) {
          const active = data
            .filter((s) => s.isActive !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          if (active.length > 0) {
            setSlides(active);
            setActiveIndex(0);
          }
        }
      })
      .catch(() => {
        // Fallback to DEFAULT_SLIDES when backend is offline
      });
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex] || slides[0];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0F2419]">
      {/* Animated Background Slides */}
      {slides.map((slide, idx) => {
        const isCurrent = idx === activeIndex;
        return (
          <img
            key={slide._id || idx}
            src={resolveSlideImage(slide.image)}
            alt={slide.title}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out ${
              isCurrent ? "opacity-100 scale-105" : "opacity-0 scale-100"
            }`}
          />
        );
      })}

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0F2419]/95" />

      {/* Content */}
      <div
        key={current._id || activeIndex}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-24 pb-16 sm:pb-20 text-center text-white animate-[fadeIn_0.7s_ease-out]"
      >
        {current.badge && (
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-[#C2EA56]/50 px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#C2EA56] mb-5 sm:mb-6">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{current.badge}</span>
          </div>
        )}

        <h1 className="font-serif text-3xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1] max-w-4xl mx-auto">
          {current.title}
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-white/85 leading-relaxed">
          {current.subtitle}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={current.ctaPrimaryLink || "/destinations"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2EA56] px-8 py-4 text-sm font-semibold text-[#0F2419] shadow-xl hover:opacity-95 transition-all hover:scale-[1.02] w-full sm:w-auto"
          >
            {current.ctaPrimaryText || "Explore Destinations"}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={current.ctaSecondaryLink || "/booking"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/30 px-8 py-4 text-sm font-semibold text-white hover:bg-white hover:text-[#0F2419] transition-all w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            {current.ctaSecondaryText || "Book via WhatsApp"}
          </Link>
        </div>

        {/* Slide Indicator Dots */}
        {slides.length > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-8 bg-[#C2EA56]"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        )}

        {/* Quick Trust Metrics */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto border-t border-white/15 pt-8 text-left sm:text-center">
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#C2EA56]">
              1,900m
            </p>
            <p className="text-xs text-white/70 mt-1">Highland Elevation</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#C2EA56]">
              6+
            </p>
            <p className="text-xs text-white/70 mt-1">Signature Estates &amp; Falls</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#C2EA56]">
              4.9★
            </p>
            <p className="text-xs text-white/70 mt-1">1,500+ Happy Travelers</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#C2EA56]">
              Instant
            </p>
            <p className="text-xs text-white/70 mt-1">WhatsApp Confirmation</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#highlights"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/60 hover:text-[#C2EA56] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
