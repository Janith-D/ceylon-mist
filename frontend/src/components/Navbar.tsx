"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarCheck } from "lucide-react";
import { useSiteSettings } from "@/lib/useSiteSettings";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const settings = useSiteSettings();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useTransparent
          ? "bg-gradient-to-b from-black/60 via-black/30 to-transparent py-5"
          : "bg-[#0F2419]/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3.5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0">
          <img
            src="/logo.png"
            alt={`${settings.brandName} Logo`}
            className="h-12 sm:h-16 w-auto object-contain shrink-0 group-hover:scale-105 transition-transform"
          />
          <div className="leading-tight min-w-0">
            <span className="font-serif text-lg sm:text-2xl font-semibold tracking-wide text-white block truncate">
              {settings.brandName}
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#C2EA56] block">
              {settings.brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href.replace("/#", "/"));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  active
                    ? "text-[#C2EA56]"
                    : "text-white/85 hover:text-[#C2EA56]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-[#C2EA56] px-5 py-2.5 text-sm font-semibold text-[#0F2419] shadow-md hover:bg-[#C2EA56] transition-all hover:scale-[1.02]"
          >
            <CalendarCheck className="h-4 w-4" />
            Book Tour
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden rounded-lg p-2 text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0F2419] border-t border-white/10 px-4 py-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium text-white/90 hover:text-[#C2EA56] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#C2EA56] px-5 py-3 text-sm font-semibold text-[#0F2419]"
          >
            <CalendarCheck className="h-4 w-4" />
            Book a Tour via WhatsApp
          </Link>
        </div>
      )}
    </header>
  );
}
