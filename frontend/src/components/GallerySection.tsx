"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, MapPin, Expand } from "lucide-react";
import { API_URL, resolvePublicImage } from "@/data/destinations";

interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  description?: string;
  image: string;
}

export default function GallerySection() {
  const [items, setItems] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/gallery`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(
        (
          data: Array<{
            _id: string;
            title: string;
            location: string;
            description?: string;
            image: string;
            isPublished?: boolean;
          }>
        ) => {
          const published = Array.isArray(data)
            ? data.filter((item) => item.isPublished !== false)
            : [];
          setItems(
            published.map((item) => ({
              id: item._id,
              title: item.title,
              location: item.location,
              description: item.description,
              image: item.image,
            }))
          );
        }
      )
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  const showPrev = () => {
    if (lightboxIndex === null || items.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
  };

  const showNext = () => {
    if (lightboxIndex === null || items.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % items.length);
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F2EFE9]/75">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <span className="inline-block rounded-full bg-[#0F2419] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
            Visual Highlands
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-[#0F2419]">
            Mist, Emerald Hills &amp; Cascades
          </h2>
          <p className="mt-3 text-base text-[#4C5B52]">
            A curated gallery from our morning tea-estate walks and waterfall
            trails across Nuwara Eliya.
          </p>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 rounded-2xl bg-white/70 animate-pulse border border-[#E6E1D8]"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#E6E1D8] p-12 text-center">
            <p className="font-serif text-2xl text-[#0F2419]">
              No gallery photos published yet
            </p>
            <p className="mt-2 text-sm text-[#4C5B52]">
              Upload photos in the Admin Panel Gallery section to display them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative h-80 w-full overflow-hidden rounded-2xl bg-[#183526] text-left shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={resolvePublicImage(item.image)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="h-4 w-4" />
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#C2EA56] font-medium">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </p>
                  {item.description && (
                    <p className="mt-1 text-xs text-white/75 line-clamp-1">
                      {item.description}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-2 sm:left-8 rounded-full bg-white/10 p-2 sm:p-3 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-w-4xl w-full overflow-hidden rounded-2xl bg-[#0F2419] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={resolvePublicImage(activeItem.image)}
                alt={activeItem.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white">
              <div>
                <h3 className="font-serif text-2xl font-semibold">
                  {activeItem.title}
                </h3>
                {activeItem.description && (
                  <p className="text-sm text-white/75 mt-1">
                    {activeItem.description}
                  </p>
                )}
              </div>
              <p className="inline-flex items-center gap-1.5 text-sm text-[#C2EA56] shrink-0">
                <MapPin className="h-4 w-4" />
                {activeItem.location}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-2 sm:right-8 rounded-full bg-white/10 p-2 sm:p-3 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
