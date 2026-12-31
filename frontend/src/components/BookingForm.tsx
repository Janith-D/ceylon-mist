"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Users,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import {
  fetchDestinations,
  resolvePublicImage,
  type Destination,
} from "@/data/destinations";
import { useSiteSettings } from "@/lib/useSiteSettings";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const PHONE_REGEX = /^\+?[0-9\s\-()]{7,18}$/;

function isValidPhone(value: string): boolean {
  if (!PHONE_REGEX.test(value.trim())) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

const PICKUP_OPTIONS = [
  "Nuwara Eliya Town Hotel / Villa",
  "Nanu Oya Railway Station",
  "Lake Gregory Resort Area",
  "Kandy City Transfer",
  "Ella / Hatton Transfer",
  "Custom Location (specify in notes)",
];

const TIME_SLOTS = [
  "Morning (7:30 AM)",
  "Mid-Morning (9:30 AM)",
  "Afternoon (1:30 PM)",
];

export default function BookingForm() {
  const settings = useSiteSettings();
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("destination");

  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loadingDestinations, setLoadingDestinations] = useState(true);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() =>
    initialSlug ? [initialSlug] : []
  );

  useEffect(() => {
    fetchDestinations()
      .then((list) => {
        setDestinations(list);
        if (initialSlug && list.some((d) => d.slug === initialSlug)) {
          setSelectedSlugs([initialSlug]);
        } else if (list.length > 0 && selectedSlugs.length === 0) {
          setSelectedSlugs([list[0].slug]);
        }
      })
      .catch(() => setDestinations([]))
      .finally(() => setLoadingDestinations(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSlug]);

  const [tourDate, setTourDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [pickup, setPickup] = useState(PICKUP_OPTIONS[0]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  const selectedDestinations = useMemo(
    () => destinations.filter((d) => selectedSlugs.includes(d.slug)),
    [destinations, selectedSlugs]
  );

  const estimatedTotal = useMemo(() => {
    const perAdult = selectedDestinations.reduce(
      (sum, d) => sum + d.pricePerPerson,
      0
    );
    return perAdult * adults + perAdult * 0.5 * children;
  }, [selectedDestinations, adults, children]);

  const toggleDestination = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const todayStr = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const errors: Record<string, string> = {};

    if (selectedDestinations.length === 0) {
      errors.destinations = "Please select at least one destination.";
    }
    if (!tourDate || tourDate < todayStr) {
      errors.tourDate = "Please choose today or a future tour date.";
    }
    if (fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    }
    if (!isValidPhone(phone)) {
      errors.phone = "Enter a valid phone / WhatsApp number (7–15 digits, e.g. +94 77 123 4567).";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setError("Please fix the highlighted fields before submitting.");
      return;
    }

    setSubmitting(true);

    // 1. Save booking to Backend / Admin Panel
    try {
      await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destinations: selectedDestinations.map((d) => ({
            slug: d.slug,
            name: d.name,
            pricePerPerson: d.pricePerPerson,
          })),
          tourDate,
          timeSlot,
          adults,
          children,
          pickupLocation: pickup,
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          notes: notes.trim(),
          estimatedTotal,
        }),
      });
    } catch {
      // Proceed to WhatsApp even if backend is temporarily unreachable
    } finally {
      setSubmitting(false);
    }

    // 2. Format & Open WhatsApp message
    const destinationList = selectedDestinations
      .map((d, i) => `${i + 1}. ${d.name} ($${d.pricePerPerson}/adult)`)
      .join("\n");

    const message = [
      `New Tour Booking Request | ${settings.brandName} (Nuwara Eliya)`,
      "",
      "Selected Destinations:",
      destinationList,
      "",
      `Tour Date: ${tourDate}`,
      `Preferred Start: ${timeSlot}`,
      `Guests: ${adults} Adult(s)${children > 0 ? `, ${children} Child(ren)` : ""}`,
      `Pickup Location: ${pickup}`,
      "",
      "Guest Details:",
      `Name: ${fullName.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      notes.trim() ? `Special Requests: ${notes.trim()}` : null,
      "",
      `Estimated Total: $${estimatedTotal.toFixed(0)} USD`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setSubmittedMessage(message);
    setSubmittedUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const copyMessage = async () => {
    if (!submittedMessage) return;
    await navigator.clipboard.writeText(submittedMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
      {/* Left: Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 space-y-10 rounded-3xl bg-white p-6 sm:p-10 border border-[#E6E1D8] shadow-sm"
      >
        {/* Step 1: Select Destinations */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C2EA56]">
                Step 01
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2419]">
                Select Your Destinations
              </h2>
            </div>
            <span className="rounded-full bg-[#F2EFE9] px-3 py-1 text-xs font-semibold text-[#0F2419]">
              {selectedDestinations.length} selected
            </span>
          </div>
          <p className="text-sm text-[#4C5B52] mb-5">
            Choose one or combine multiple tea factories and waterfalls into a
            single private Nuwara Eliya journey.
          </p>

          {loadingDestinations ? (
            <p className="text-sm text-[#5C6B62]">Loading destinations...</p>
          ) : destinations.length === 0 ? (
            <p className="text-sm text-[#5C6B62]">
              No destinations available yet. Please add destinations in the Admin Panel.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {destinations.map((dest) => {
                const isSelected = selectedSlugs.includes(dest.slug);
                return (
                  <button
                    key={dest.slug}
                    type="button"
                    onClick={() => toggleDestination(dest.slug)}
                    className={`flex items-center gap-3.5 rounded-2xl p-3.5 text-left border transition-all ${
                      isSelected
                        ? "border-[#0F2419] bg-[#0F2419]/[0.04] ring-1 ring-[#0F2419]"
                        : "border-[#E6E1D8] bg-white hover:border-[#C2EA56]"
                    }`}
                  >
                    <img
                      src={resolvePublicImage(dest.image)}
                      alt={dest.name}
                      className="h-16 w-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0F2419] block">
                        {dest.category}
                      </span>
                      <p className="font-semibold text-sm text-[#0F2419] truncate">
                        {dest.name}
                      </p>
                      <p className="text-xs text-[#5C6B62]">
                        ${dest.pricePerPerson}/adult • {dest.duration}
                      </p>
                    </div>
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? "bg-[#0F2419] border-[#0F2419] text-white"
                          : "border-[#CFC8BC]"
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Step 2: Date, Time & Guests */}
        <div className="border-t border-[#EFECE6] pt-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C2EA56]">
            Step 02
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2419] mb-5">
            Date, Time &amp; Group Size
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
                Preferred Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C2EA56]" />
                <input
                  type="date"
                  min={todayStr}
                  required
                  value={tourDate}
                  onChange={(e) => setTourDate(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] pl-10 pr-4 py-3 text-sm text-[#1A241E] focus:border-[#0F2419] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
                Start Time
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A241E] focus:border-[#0F2419] focus:outline-none"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Adults Counter */}
            <div className="flex items-center justify-between rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-[#0F2419]">Adults</p>
                <p className="text-xs text-[#5C6B62]">Ages 13+</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAdults((a) => Math.max(1, a - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#DDD7CC] text-[#0F2419] hover:bg-[#0F2419] hover:text-white transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-5 text-center font-semibold text-sm">
                  {adults}
                </span>
                <button
                  type="button"
                  onClick={() => setAdults((a) => Math.min(20, a + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#DDD7CC] text-[#0F2419] hover:bg-[#0F2419] hover:text-white transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Children Counter */}
            <div className="flex items-center justify-between rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-[#0F2419]">Children</p>
                <p className="text-xs text-[#5C6B62]">Ages 4–12 (50% off)</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setChildren((c) => Math.max(0, c - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#DDD7CC] text-[#0F2419] hover:bg-[#0F2419] hover:text-white transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-5 text-center font-semibold text-sm">
                  {children}
                </span>
                <button
                  type="button"
                  onClick={() => setChildren((c) => Math.min(15, c + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#DDD7CC] text-[#0F2419] hover:bg-[#0F2419] hover:text-white transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
              Pickup Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C2EA56]" />
              <select
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] pl-10 pr-4 py-3 text-sm text-[#1A241E] focus:border-[#0F2419] focus:outline-none"
              >
                {PICKUP_OPTIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Step 3: Traveler Information */}
        <div className="border-t border-[#EFECE6] pt-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C2EA56]">
            Step 03
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2419] mb-5">
            Your Contact Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setFieldErrors((p) => ({ ...p, fullName: "" }));
                }}
                placeholder="e.g. Sarah Fernando"
                className={`w-full rounded-xl border bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A241E] focus:outline-none ${
                  fieldErrors.fullName ? "border-red-500" : "border-[#DDD7CC] focus:border-[#0F2419]"
                }`}
              />
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
                WhatsApp / Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setFieldErrors((p) => ({ ...p, phone: "" }));
                }}
                placeholder="e.g. +94 77 123 4567"
                className={`w-full rounded-xl border bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A241E] focus:outline-none ${
                  fieldErrors.phone ? "border-red-500" : "border-[#DDD7CC] focus:border-[#0F2419]"
                }`}
              />
              {fieldErrors.phone && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setFieldErrors((p) => ({ ...p, email: "" }));
                }}
                placeholder="you@example.com"
                className={`w-full rounded-xl border bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A241E] focus:outline-none ${
                  fieldErrors.email ? "border-red-500" : "border-[#DDD7CC] focus:border-[#0F2419]"
                }`}
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
                Special Requests / Hotel Name
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Hotel name, train arrival time, dietary needs, or photography requests..."
                className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A241E] focus:border-[#0F2419] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-base font-bold text-[#0F2419] shadow-lg hover:bg-[#1EB956] hover:text-white disabled:opacity-60 transition-all"
        >
          <MessageCircle className="h-5 w-5" />
          {submitting ? "Saving & Opening WhatsApp..." : "Send Booking via WhatsApp"}
        </button>

        {/* Confirmation Fallback Panel */}
        {submittedUrl && (
          <div className="rounded-2xl bg-[#0F2419] p-6 text-white space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-[#6EE79A] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-2xl font-semibold">
                  WhatsApp Booking Ready!
                </h3>
                <p className="text-sm text-white/75 mt-1">
                  Your formatted tour booking has been prepared. If WhatsApp did
                  not open automatically, use the button below.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-[#0F2419] hover:bg-[#1EB956] hover:text-white transition-colors"
              >
                Open WhatsApp Chat
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={copyMessage}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <Copy className="h-4 w-4" />
                {copied ? "Copied!" : "Copy Booking Message"}
              </button>
            </div>
          </div>
        )}
      </form>

      {/* Right: Live Booking Summary */}
      <aside className="lg:sticky lg:top-28 rounded-3xl bg-[#0F2419] p-8 text-white shadow-xl border border-white/10 space-y-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2EA56]">
            Live Itinerary Summary
          </span>
          <h3 className="mt-1 font-serif text-3xl font-semibold">
            Your Highland Tour
          </h3>
        </div>

        {/* Selected list */}
        <div className="space-y-3 border-t border-white/15 pt-5">
          {selectedDestinations.length === 0 ? (
            <p className="text-sm text-white/60 italic">
              No destinations selected yet.
            </p>
          ) : (
            selectedDestinations.map((d) => (
              <div
                key={d.slug}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span className="text-white/90 font-medium">{d.name}</span>
                <span className="text-[#C2EA56] font-semibold shrink-0">
                  ${d.pricePerPerson}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Details */}
        <div className="space-y-2.5 border-t border-white/15 pt-5 text-sm text-white/75">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#C2EA56]" />
              Guests
            </span>
            <span className="text-white font-medium">
              {adults} Adults{children > 0 ? `, ${children} Children` : ""}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#C2EA56]" />
              Date
            </span>
            <span className="text-white font-medium">
              {tourDate || "Not selected"}
            </span>
          </div>
        </div>

        {/* Total */}
        <div className="border-t border-white/15 pt-5 flex items-baseline justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-white/60">
              Estimated Total
            </p>
            <p className="text-[11px] text-white/50">Pay on tour day</p>
          </div>
          <p className="font-serif text-4xl font-semibold text-[#C2EA56]">
            ${estimatedTotal.toFixed(0)}
          </p>
        </div>

        <p className="text-xs leading-relaxed text-white/60 border-t border-white/10 pt-4">
          No advance card payment required. Clicking &ldquo;Send Booking via
          WhatsApp&rdquo; connects you directly with our Nuwara Eliya coordinator.
        </p>
      </aside>
    </div>
  );
}
