"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Mountain,
  Star,
  Sun,
} from "lucide-react";
import {
  fetchDestinations,
  resolvePublicImage,
  SITE_CONFIG,
  type Destination,
} from "@/data/destinations";

export default function DestinationDetailClient() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const [destination, setDestination] = useState<Destination | null>(null);
  const [related, setRelated] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDestinations()
      .then((list) => {
        const found = list.find((d) => d.slug === slug) || null;
        setDestination(found);
        setRelated(list.filter((d) => d.slug !== slug).slice(0, 3));
      })
      .catch(() => {
        setDestination(null);
        setRelated([]);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 text-sm text-[#4C5B52]">
        Loading destination details...
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#0F2419]">
          Destination Not Found
        </h1>
        <p className="mt-3 text-sm text-[#4C5B52]">
          This destination may have been removed or is not published yet.
        </p>
        <Link
          href="/destinations"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-6 py-3 text-sm font-semibold text-[#C2EA56]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Destinations
        </Link>
      </div>
    );
  }

  const rating = destination.rating ?? 5.0;
  const reviewsCount = destination.reviewsCount ?? 0;

  const directWhatsAppUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SITE_CONFIG.brandName}! I would like to book the "${destination.name}" tour ($${destination.pricePerPerson}/guest). Please share availability.`
  )}`;

  return (
    <div className="bg-transparent min-h-screen">
      {/* HERO */}
      <section className="relative min-h-[420px] sm:h-[65vh] flex items-end bg-[#0F2419] text-white overflow-hidden">
        <img
          src={resolvePublicImage(destination.image)}
          alt={destination.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2419] via-[#0F2419]/45 to-black/40" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-12 pt-28">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C2EA56] hover:text-white transition-colors mb-5"
          >
            <ArrowLeft className="h-4 w-4" />
            All Destinations
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="rounded-full bg-[#C2EA56] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F2419]">
              {destination.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-medium text-white">
              <Star className="h-3.5 w-3.5 fill-[#C2EA56] text-[#C2EA56]" />
              {rating.toFixed(1)}
              {reviewsCount > 0 ? ` (${reviewsCount} reviews)` : ""}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-6xl font-semibold leading-tight">
            {destination.name}
          </h1>
          <p className="mt-2 text-base sm:text-xl text-white/85 max-w-2xl">
            {destination.tagline}
          </p>
        </div>
      </section>

      {/* MAIN CONTENT + STICKY BOOKING CARD */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2 space-y-12">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-2xl bg-white p-6 border border-[#E6E1D8] shadow-sm">
                <div>
                  <span className="flex items-center gap-1.5 text-xs text-[#5C6B62]">
                    <MapPin className="h-3.5 w-3.5 text-[#0F2419]" />
                    Location
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0F2419]">
                    {destination.location}
                  </p>
                </div>
                <div>
                  <span className="flex items-center gap-1.5 text-xs text-[#5C6B62]">
                    <Clock className="h-3.5 w-3.5 text-[#0F2419]" />
                    Duration
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0F2419]">
                    {destination.duration || "Flexible"}
                  </p>
                </div>
                <div>
                  <span className="flex items-center gap-1.5 text-xs text-[#5C6B62]">
                    <Mountain className="h-3.5 w-3.5 text-[#0F2419]" />
                    Altitude
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0F2419]">
                    {destination.altitude || "Highlands"}
                  </p>
                </div>
                <div>
                  <span className="flex items-center gap-1.5 text-xs text-[#5C6B62]">
                    <Sun className="h-3.5 w-3.5 text-[#0F2419]" />
                    Best Time
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0F2419]">
                    {destination.bestTime || "Morning"}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#0F2419]">
                  About This Journey
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#3B4A41]">
                  {destination.description}
                </p>
              </div>

              {(destination.highlights?.length || destination.included?.length) ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {destination.highlights && destination.highlights.length > 0 && (
                    <div className="rounded-2xl bg-white p-7 border border-[#E6E1D8]">
                      <h3 className="font-serif text-2xl font-semibold text-[#0F2419] mb-4">
                        Journey Highlights
                      </h3>
                      <ul className="space-y-3">
                        {destination.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[#3B4A41]"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#0F2419] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {destination.included && destination.included.length > 0 && (
                    <div className="rounded-2xl bg-[#F2EFE9] p-7 border border-[#E6E1D8]">
                      <h3 className="font-serif text-2xl font-semibold text-[#0F2419] mb-4">
                        What&apos;s Included
                      </h3>
                      <ul className="space-y-3">
                        {destination.included.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[#3B4A41]"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#0F2419] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : null}

              {destination.itinerary && destination.itinerary.length > 0 && (
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-[#0F2419] mb-6">
                    Sample Itinerary
                  </h2>
                  <div className="space-y-4">
                    {destination.itinerary.map((step, i) => (
                      <div
                        key={i}
                        className="flex gap-5 rounded-2xl bg-white p-6 border border-[#E6E1D8]"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F2419] text-sm font-bold text-[#C2EA56]">
                          0{i + 1}
                        </div>
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-widest text-[#0F2419]">
                            {step.time}
                          </span>
                          <h4 className="font-serif text-xl font-semibold text-[#0F2419] mt-0.5">
                            {step.title}
                          </h4>
                          <p className="mt-1 text-sm text-[#4C5B52]">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:sticky lg:top-28 rounded-3xl bg-[#0F2419] p-8 text-white shadow-2xl border border-white/10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2EA56]">
                Reserve This Experience
              </span>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-semibold text-white">
                  ${destination.pricePerPerson}
                </span>
                <span className="text-sm text-white/70">/ per guest</span>
              </div>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                Book {destination.name} on its own or combine it with other
                Nuwara Eliya tea estates and waterfalls.
              </p>

              <div className="mt-8 space-y-3">
                <Link
                  href={`/booking?destination=${destination.slug}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C2EA56] px-6 py-4 text-sm font-semibold text-[#0F2419] hover:opacity-90 transition-opacity"
                >
                  Book This Tour Now
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366]/15 border border-[#25D366]/45 px-6 py-3.5 text-sm font-semibold text-[#6EE79A] hover:bg-[#25D366] hover:text-[#0F2419] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Quick WhatsApp Inquiry
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 bg-white/75 border-t border-[#EAE5DC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-semibold text-[#0F2419] mb-8">
              Pair With Nearby Journeys
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/destinations/${item.slug}`}
                  className="group flex items-center gap-4 rounded-2xl bg-[#FAF9F6] p-4 border border-[#E6E1D8] hover:border-[#0F2419] transition-colors"
                >
                  <img
                    src={resolvePublicImage(item.image)}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#0F2419]">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#0F2419] group-hover:text-[#1F4E37]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#4C5B52]">
                      ${item.pricePerPerson} / guest • {item.duration}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
