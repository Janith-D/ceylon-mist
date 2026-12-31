"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { useSiteSettings } from "@/lib/useSiteSettings";

export default function Footer() {
  const settings = useSiteSettings();
  const quickWhatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${settings.brandName}! I would like to inquire about a Tea Factory & Waterfall tour in Nuwara Eliya.`
  )}`;

  return (
    <footer className="relative overflow-hidden bg-[#0F2419] text-white/85 border-t border-white/10">
      {/* White Tea Leaf Sketch Watermark from /OIP.png */}
      <img
        src="/OIP.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-2 sm:right-8 bottom-0 h-[92%] max-h-[380px] w-auto object-contain brightness-0 invert opacity-[0.18]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo.png"
                alt={`${settings.brandName} Logo`}
                className="h-16 sm:h-20 w-auto object-contain"
              />
              <div className="leading-tight">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-white whitespace-nowrap">
                  {settings.brandName}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C2EA56]">
                  {settings.brandSubtitle}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              {settings.footerText}
            </p>
            <a
              href={quickWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 px-4 py-2 text-xs font-semibold text-[#6EE79A] hover:bg-[#25D366] hover:text-[#0F2419] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2EA56] mb-5">
              Explore
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-[#C2EA56] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-[#C2EA56] transition-colors">
                  All Destinations
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#C2EA56] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-[#C2EA56] transition-colors">
                  Tour Booking
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C2EA56] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C2EA56] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2EA56] mb-5">
              Experiences
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/destinations" className="hover:text-[#C2EA56] transition-colors">
                  Tea Factory Tours
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-[#C2EA56] transition-colors">
                  Waterfall Trails
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#C2EA56] transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-[#C2EA56] transition-colors">
                  Custom Highland Route
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2EA56] mb-5">
              Highland Office
            </h4>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C2EA56] shrink-0 mt-1" />
                <span>{settings.region}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C2EA56] shrink-0" />
                <a href={`tel:${settings.displayPhone}`} className="hover:text-white">
                  {settings.displayPhone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#C2EA56] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © 2026 {settings.brandName} | {settings.brandSubtitle}. All rights reserved.
          </p>
          <p>Crafted in the highlands of Nuwara Eliya, Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
