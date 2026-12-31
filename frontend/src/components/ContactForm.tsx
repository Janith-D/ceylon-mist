"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { useSiteSettings } from "@/lib/useSiteSettings";

export default function ContactForm() {
  const settings = useSiteSettings();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Custom Tea & Waterfall Tour");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (phone.trim() && (digits.length < 7 || digits.length > 15 || !/^\+?[0-9\s\-()]{7,18}$/.test(phone.trim()))) {
      setError("Please enter a valid phone number (7–15 digits).");
      return;
    }
    if (message.trim().length < 10) {
      setError("Message must be at least 10 characters long.");
      return;
    }

    const text = [
      `Website Inquiry | ${settings.brandName}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Topic: ${subject.trim()}`,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    setSent(true);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-8 sm:p-10 border border-[#E6E1D8] shadow-sm space-y-5"
    >
      <h2 className="font-serif text-3xl font-semibold text-[#0F2419]">
        Send Us a Message
      </h2>
      <p className="text-sm text-[#4C5B52]">
        Have a question about train pickups, group sizes, or custom routes?
        Send your note directly to our WhatsApp desk.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
            Your Name
          </label>
          <input
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3 text-sm focus:border-[#0F2419] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3 text-sm focus:border-[#0F2419] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
            Phone / WhatsApp (Optional)
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+94 77 123 4567"
            className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3 text-sm focus:border-[#0F2419] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
            Subject
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3 text-sm focus:border-[#0F2419] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
          Message
        </label>
        <textarea
          rows={4}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your travel dates and what you'd like to see..."
          className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-4 py-3 text-sm focus:border-[#0F2419] focus:outline-none"
        />
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F2419] px-7 py-4 text-sm font-semibold text-[#C2EA56] hover:bg-[#183526] transition-colors"
      >
        <Send className="h-4 w-4" />
        Send via WhatsApp
      </button>

      {sent && (
        <p className="flex items-center gap-2 text-xs font-medium text-[#183526] bg-[#F2EFE9] rounded-xl p-3">
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          WhatsApp opened with your inquiry! Our team typically replies within
          10 minutes.
        </p>
      )}
    </form>
  );
}
