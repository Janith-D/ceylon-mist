import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/destinations";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Prem City Tour | Nuwara Eliya",
  description:
    "Get in touch with Prem City Tour in Nuwara Eliya via WhatsApp, phone, or email for tea factory and waterfall tour bookings.",
};

export default function ContactPage() {
  const quickWa = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prem City Tour! I have a question about your Nuwara Eliya tours."
  )}`;

  return (
    <div className="bg-transparent min-h-screen">
      {/* Header */}
      <section className="bg-[#0F2419] pt-36 pb-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C2EA56]">
            Get in Touch
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold">
            Contact Our Nuwara Eliya Team
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/80">
            We are based right in the heart of Nuwara Eliya and ready to help
            plan your tea factory and waterfall adventure.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl bg-[#0F2419] p-8 text-white space-y-6">
              <h2 className="font-serif text-3xl font-semibold">
                Highland Desk
              </h2>
              <div className="space-y-5 text-sm text-white/80">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#C2EA56] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Location</p>
                    <p>{SITE_CONFIG.region}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-[#C2EA56] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Phone &amp; Hotline</p>
                    <a
                      href={`tel:${SITE_CONFIG.displayPhone}`}
                      className="hover:text-[#C2EA56]"
                    >
                      {SITE_CONFIG.displayPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-[#C2EA56] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="hover:text-[#C2EA56]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 text-[#C2EA56] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Operating Hours</p>
                    <p>{SITE_CONFIG.hours}</p>
                  </div>
                </div>
              </div>

              <a
                href={quickWa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0F2419] hover:bg-[#1EB956] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Direct WhatsApp Chat
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
