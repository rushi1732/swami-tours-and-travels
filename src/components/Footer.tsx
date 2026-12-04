import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Navigation } from "lucide-react";
import { BRAND, NAV_LINKS, TOUR_PACKAGES } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const generalWhatsApp = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to enquire about vehicle rentals and tour packages.`
  );

  return (
    <footer className="border-t border-[#D2B47A]/20 bg-[#09090B] text-[#D8D2C5] pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <BrandMark size={40} className="text-[#D2B47A]" />
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.14em] text-[#FAF7F0]">
                  {BRAND.name}
                </p>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#D2B47A]">
                  {BRAND.tagline}
                </p>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-[#9D9689]">
              A dedicated local travel and private fleet service headquartered in
              Shringartali, Guhagar, Ratnagiri — connecting Konkan, Mumbai, Pune,
              and Goa with dependable vehicles and transparent rates.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#D2B47A] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
              <a
                href={BRAND.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#D2B47A]/35 px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF7F0] transition-colors hover:border-[#D2B47A] hover:text-[#E7CFA0]"
              >
                <Navigation className="h-3.5 w-3.5 text-[#D2B47A]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D2B47A]">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-[#D8D2C5] hover:text-[#E7CFA0] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book"
                  className="inline-block py-0.5 text-[#D2B47A] hover:text-[#E7CFA0] transition-colors"
                >
                  Book Your Ride
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tours */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D2B47A]">
              Tour Circuits
            </h2>
            <ul className="space-y-2.5 text-sm">
              {TOUR_PACKAGES.map((pkg) => (
                <li key={pkg.id}>
                  <Link
                    href={`/packages#${pkg.id}`}
                    className="inline-block py-0.5 text-[#9D9689] hover:text-[#FAF7F0] transition-colors"
                  >
                    {pkg.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D2B47A]">
              Head Office
            </h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                <p className="leading-relaxed text-[#D8D2C5]">{BRAND.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                <a
                  href={BRAND.phoneHref}
                  className="font-mono text-sm tracking-wide text-[#FAF7F0] hover:text-[#E7CFA0] transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm tracking-wide text-[#FAF7F0] hover:text-[#E7CFA0] transition-colors"
                >
                  WhatsApp: {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#9D9689]">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-[0.14em] uppercase text-[#D2B47A]/80">
            Shringartali · Guhagar · Ratnagiri · Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
}
