"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useSiteSettings } from "@/lib/useSiteSettings";

const POPUP_INTERVAL_MS = 30_000; // 0.5 minutes (30 seconds)

export default function FloatingWhatsApp() {
  const settings = useSiteSettings();
  const [popupOpen, setPopupOpen] = useState(false);

  const url = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${settings.brandName}! I'd love to plan a Tea Factory & Waterfall tour in Nuwara Eliya.`
  )}`;

  // Show WhatsApp tea-tour popup every 0.5 minutes (30s)
  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setPopupOpen(true);
    }, 5000);

    const interval = setInterval(() => {
      setPopupOpen(true);
    }, POPUP_INTERVAL_MS);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {/* Auto Popup Card every 0.5 minutes */}
      {popupOpen && (
        <div className="w-[calc(100vw-2rem)] max-w-[320px] rounded-2xl bg-white border border-[#E6E1D8] shadow-2xl overflow-hidden animate-[fadeIn_0.35s_ease-out]">
          <div className="bg-[#0F2419] px-4 py-3 flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Prem City Tour"
                className="h-8 w-8 rounded-full object-contain"
              />
              <div className="leading-tight">
                <p className="text-xs font-bold text-white">
                  {settings.brandName}
                </p>
                <p className="text-[10px] text-[#C2EA56] uppercase tracking-wider">
                  Nuwara Eliya • Online
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              aria-label="Close WhatsApp popup"
              className="rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 bg-[#FAF9F6] space-y-3">
            <div className="rounded-xl bg-white p-3 text-xs text-[#3B4A41] border border-[#E6E1D8] shadow-xs leading-relaxed">
              Hi there! Planning a Tea Factory or Waterfall tour in Nuwara Eliya?
              Message us on WhatsApp for instant availability &amp; pickup.
            </div>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1EB956] transition-colors shadow-sm"
            >
              Start WhatsApp Chat
            </a>
          </div>
        </div>
      )}

      {/* Floating Tea Leaf (/OIP.png) WhatsApp Trigger */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Prem City Tour on WhatsApp"
        className="group block hover:scale-110 transition-transform duration-300"
      >
        <img
          src="/OIP.png"
          alt="Chat on WhatsApp"
          className="h-16 w-16 sm:h-20 sm:w-20 object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
        />
      </a>
    </div>
  );
}
