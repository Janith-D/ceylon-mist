import Link from "next/link";
import { Clock, Mountain, Star, ArrowRight } from "lucide-react";
import { resolvePublicImage, type Destination } from "@/data/destinations";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  const rating = destination.rating ?? 5.0;
  const reviewsCount = destination.reviewsCount ?? 0;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-[#E6E1D8] shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <Link
        href={`/destinations/${destination.slug}`}
        className="relative h-64 w-full overflow-hidden bg-[#183526]"
      >
        <img
          src={resolvePublicImage(destination.image)}
          alt={destination.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

        {/* Category Pill */}
        <span className="absolute top-4 left-4 rounded-full bg-[#0F2419]/85 backdrop-blur-sm border border-[#C2EA56]/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C2EA56]">
          {destination.category}
        </span>

        {/* Price Pill */}
        <span className="absolute top-4 right-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0F2419] shadow">
          ${destination.pricePerPerson}{" "}
          <span className="font-normal text-[#4C5B52]">/ guest</span>
        </span>

        {/* Rating */}
        <div className="absolute bottom-3.5 left-4 flex items-center gap-1.5 text-white text-xs font-medium">
          <Star className="h-3.5 w-3.5 fill-[#C2EA56] text-[#C2EA56]" />
          <span>{rating.toFixed(1)}</span>
          {reviewsCount > 0 && (
            <span className="text-white/70">({reviewsCount} reviews)</span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-4 text-xs text-[#5C6B62] mb-2.5">
          {destination.duration && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#C2EA56]" />
              {destination.duration}
            </span>
          )}
          {destination.altitude && (
            <span className="inline-flex items-center gap-1">
              <Mountain className="h-3.5 w-3.5 text-[#C2EA56]" />
              {destination.altitude}
            </span>
          )}
        </div>

        <Link href={`/destinations/${destination.slug}`}>
          <h3 className="font-serif text-2xl font-semibold text-[#0F2419] group-hover:text-[#1F4E37] transition-colors">
            {destination.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm leading-relaxed text-[#4C5B52] line-clamp-3 flex-1">
          {destination.shortDescription}
        </p>

        <div className="mt-6 pt-4 border-t border-[#EFECE6] flex items-center justify-between">
          <Link
            href={`/destinations/${destination.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2419] hover:text-[#183526] transition-colors"
          >
            View Journey
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href={`/booking?destination=${destination.slug}`}
            className="rounded-full bg-[#F2EFE9] px-4 py-1.5 text-xs font-semibold text-[#0F2419] hover:bg-[#0F2419] hover:text-[#C2EA56] transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
