"use client";

import { useEffect, useState } from "react";
import { Star, MessageSquarePlus, X, CheckCircle2, ShieldCheck } from "lucide-react";
import { fetchDestinations, type Destination } from "@/data/destinations";

interface ReviewItem {
  _id: string;
  name: string;
  origin: string;
  tour: string;
  rating: number;
  comment: string;
  adminReply?: string;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const FALLBACK_REVIEWS: ReviewItem[] = [
  {
    _id: "r1",
    name: "Elena & Marcus Vance",
    origin: "London, UK",
    tour: "Pedro Tea Estate & Ramboda Falls",
    rating: 5,
    comment:
      "Walking through Pedro Tea Factory at sunrise followed by Ramboda Falls in the morning mist was the highlight of our Sri Lanka trip. Seamless WhatsApp coordination from our hotel.",
    adminReply: "Thank you Elena & Marcus! We loved hosting you in Nuwara Eliya.",
  },
  {
    _id: "r2",
    name: "Kenji Takahashi",
    origin: "Tokyo, Japan",
    tour: "St. Clair's & Damro Labookellie",
    rating: 5,
    comment:
      "Our guide knew the exact quiet viewpoints at St. Clair's Falls and arranged a private veranda tasting at Labookellie. Effortless, refined, and deeply authentic.",
  },
  {
    _id: "r3",
    name: "Amaya Perera",
    origin: "Colombo, Sri Lanka",
    tour: "Lover's Leap & Bluefield Trail",
    rating: 5,
    comment:
      "Booked a family weekend journey in two minutes via WhatsApp. The vehicle was spotless, punctual at Nanu Oya station, and the Lover's Leap trail was magical.",
  },
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(FALLBACK_REVIEWS);
  const [modalOpen, setModalOpen] = useState(false);

  const [tourOptions, setTourOptions] = useState<Destination[]>([]);
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [tour, setTour] = useState("Nuwara Eliya Tour");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchDestinations()
      .then((list) => {
        setTourOptions(list);
        if (list.length > 0) setTour(list[0].name);
      })
      .catch(() => {});

    fetch(`${API_URL}/reviews`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: ReviewItem[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setReviews(data);
        }
      })
      .catch(() => {
        // Keep fallback reviews if backend is offline
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (name.trim().length < 2) {
      setFormError("Please enter your name (at least 2 characters).");
      return;
    }
    if (origin.trim().length < 2) {
      setFormError("Please enter your city or country.");
      return;
    }
    if (comment.trim().length < 10) {
      setFormError("Please write a review of at least 10 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          origin: origin.trim(),
          tour,
          rating,
          comment: comment.trim(),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Could not submit review");
      }
      setSubmitted(true);
      setName("");
      setOrigin("");
      setComment("");
      setRating(5);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error ? err.message : "Failed to submit review"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-white/75">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0F2419] bg-[#C2EA56] px-3 py-1 rounded-full inline-block">
              Traveler Stories
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#0F2419]">
              Memories from the Highlands
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormError(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-6 py-3 text-sm font-semibold text-[#C2EA56] hover:bg-[#183526] transition-colors self-start md:self-auto"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Write a Review
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((t) => (
            <div
              key={t._id}
              className="rounded-2xl bg-[#FAF9F6] p-7 border border-[#E6E1D8] flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#C2EA56] text-[#0F2419]"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#3B4A41] italic">
                  &ldquo;{t.comment}&rdquo;
                </p>

                {t.adminReply && (
                  <div className="mt-4 rounded-xl bg-[#0F2419]/5 border-l-4 border-[#C2EA56] p-3 text-xs text-[#0F2419]">
                    <span className="inline-flex items-center gap-1 font-semibold block mb-0.5">
                      <ShieldCheck className="h-3.5 w-3.5" /> Prem City Tour Reply:
                    </span>
                    {t.adminReply}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6E1D8]">
                <p className="font-semibold text-sm text-[#0F2419]">{t.name}</p>
                <p className="text-xs text-[#5C6B62]">
                  {t.origin} • {t.tour}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write a Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-2xl font-semibold text-[#0F2419]">
                Share Your Journey Review
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-[#5C6B62] hover:bg-[#F2EFE9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
                <h4 className="font-serif text-2xl font-semibold text-[#0F2419]">
                  Thank You for Your Review!
                </h4>
                <p className="text-sm text-[#4C5B52]">
                  Your review has been sent to our team and will appear on the
                  website once approved.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-3 rounded-full bg-[#0F2419] px-6 py-2.5 text-sm font-semibold text-[#C2EA56]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                      Your Name
                    </label>
                    <input
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Fernando"
                      className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                      City / Country
                    </label>
                    <input
                      required
                      minLength={2}
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="e.g. London, UK"
                      className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                    Tour Visited
                  </label>
                  <select
                    value={tour}
                    onChange={(e) => setTour(e.target.value)}
                    className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                  >
                    {tourOptions.length === 0 ? (
                      <option value="Nuwara Eliya Tour">Nuwara Eliya Tour</option>
                    ) : (
                      tourOptions.map((d) => (
                        <option key={d.slug} value={d.name}>
                          {d.name}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                    Rating
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1"
                      >
                        <Star
                          className={`h-6 w-6 transition-colors ${
                            star <= rating
                              ? "fill-[#C2EA56] text-[#0F2419]"
                              : "text-[#CFC8BC]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                    Your Experience
                  </label>
                  <textarea
                    required
                    minLength={10}
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share what you loved about the tea factory, waterfall, or guide..."
                    className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm"
                  />
                </div>

                {formError && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs text-red-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#0F2419] px-6 py-3.5 text-sm font-semibold text-[#C2EA56] hover:bg-[#183526] disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
