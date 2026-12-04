import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Navigation } from "lucide-react";
import { BRAND, FOOTER_LINKS } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const generalWhatsApp = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to enquire about a cab or tour package.`
  );

  return (
    <footer className="relative bg-[#D9B14A] text-[#FFFFFF] pb-20 md:pb-0">
      {/* Signature Top Checkered Border (Template footer > em) */}
      <div className="chess-strip-ivory" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between border-b border-white/25 pb-8">
          <div className="space-y-2 max-w-xl">
            <p className="font-serif text-xl sm:text-2xl font-bold uppercase tracking-[0.06em] text-[#FFFFFF]">
              {BRAND.name}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0B0B0E]/85">
              {BRAND.tagline}
            </p>
            <p className="flex items-start gap-2 text-xs sm:text-sm text-[#FFFFFF] pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B0B0E]" aria-hidden="true" />
              <span>{BRAND.address}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#0B0B0E] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F0CE76] hover:bg-[#1E1C18] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{BRAND.phoneDisplay}</span>
            </a>

            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-template-ivory text-xs px-5 py-2.5 min-h-[44px]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Booking</span>
            </a>

            <a
              href={BRAND.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/60 px-4 py-2.5 font-serif text-xs uppercase tracking-[0.1em] text-[#FFFFFF] hover:bg-[#0B0B0E] hover:border-[#0B0B0E] transition-colors"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs uppercase tracking-[0.08em]">
          <p className="font-serif text-[#FFFFFF]">
            {BRAND.name} &copy; {new Date().getFullYear()} · Shringartali, Guhagar, Ratnagiri
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-serif text-[#FFFFFF] hover:text-[#0B0B0E] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
