"use client";

import { useEffect, useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  _id: string;
  question: string;
  answer: string;
  category: string;
  order?: number;
  isPublished?: boolean;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const FALLBACK_FAQS: FaqItem[] = [
  {
    _id: "faq-1",
    question: "How does WhatsApp tour booking work?",
    answer:
      "Select your destinations, date, and group size on our Booking page. Submitting automatically saves your reservation and opens WhatsApp directly with our Nuwara Eliya coordinator.",
    category: "Booking",
  },
  {
    _id: "faq-2",
    question: "Can I combine a tea factory and a waterfall in one day?",
    answer:
      "Yes! Most guests pair Pedro Tea Estate with Lover's Leap Waterfall in the morning, or Damro Labookellie with Ramboda Falls.",
    category: "Itineraries",
  },
  {
    _id: "faq-3",
    question: "Do you pick up from Nanu Oya Railway Station?",
    answer:
      "Yes, we offer punctual pickups from Nanu Oya Railway Station, Nuwara Eliya hotels, Lake Gregory resorts, and Kandy.",
    category: "Transport",
  },
  {
    _id: "faq-4",
    question: "What is the best time of day to visit tea factories?",
    answer:
      "Mornings between 7:30 AM and 11:30 AM are ideal, as factories are actively processing freshly plucked leaves and mountain mist is at its most scenic.",
    category: "Tea Factories",
  },
];

export default function FaqSection() {
  const [faqs, setFaqs] = useState<FaqItem[]>(FALLBACK_FAQS);
  const [openId, setOpenId] = useState<string | null>(FALLBACK_FAQS[0]._id);

  useEffect(() => {
    fetch(`${API_URL}/faqs`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: FaqItem[]) => {
        if (Array.isArray(data)) {
          const published = data
            .filter((f) => f.isPublished !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          if (published.length > 0) {
            setFaqs(published);
            setOpenId(published[0]._id);
          }
        }
      })
      .catch(() => {
        // Fallback to default FAQs when backend is offline
      });
  }, []);

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#FAF9F6]/85 border-t border-[#EAE5DC]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2419] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#C2EA56]">
            <HelpCircle className="h-3.5 w-3.5" />
            Common Questions
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-[#0F2419]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#4C5B52]">
            Everything you need to know about Nuwara Eliya tea factory tours,
            waterfall trails, and pickups.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq) => {
            const isOpen = openId === faq._id;
            return (
              <div
                key={faq._id}
                className="rounded-2xl bg-white border border-[#E6E1D8] overflow-hidden shadow-xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq._id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#0F2419] bg-[#C2EA56]/45 px-2.5 py-0.5 rounded-full">
                      {faq.category}
                    </span>
                    <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#0F2419]">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-[#0F2419] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base leading-relaxed text-[#4C5B52] border-t border-[#F2EFE9]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
