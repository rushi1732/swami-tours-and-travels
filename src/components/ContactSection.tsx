import React from "react";
import { MapPin, Phone, MessageCircle, Navigation, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to speak with your dispatch desk regarding a trip.`
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#121216] py-20 sm:py-28 border-t border-[#D2B47A]/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#D2B47A]">
                07 · Head Office &amp; Dispatch
              </p>
              <h2
                id="contact-heading"
                className="font-serif text-3xl sm:text-5xl font-medium text-[#FAF7F0]"
              >
                Reach Our Travel Desk
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#D8D2C5]">
                Direct phone and WhatsApp assistance from our headquarters in Shringartali,
                Guhagar, Ratnagiri — serving local Konkan routes, airport runs, and
                outstation tours across Maharashtra and Goa.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-[#D2B47A]/25 bg-[#09090B] p-6 flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                <div className="space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#D2B47A]">
                    Head Office Address
                  </h3>
                  <p className="text-base leading-relaxed text-[#FAF7F0]">{BRAND.address}</p>
                  <a
                    href={BRAND.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7CFA0] hover:underline pt-1"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Google Maps Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={BRAND.phoneHref}
                  className="group border border-[#D2B47A]/25 bg-[#09090B] p-6 transition-colors hover:border-[#D2B47A]"
                >
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#D2B47A]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Direct Call</span>
                  </div>
                  <p className="mt-3 font-mono text-lg font-medium text-[#FAF7F0] group-hover:text-[#E7CFA0] transition-colors">
                    {BRAND.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-[#9D9689]">Tap to call directly</p>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#D2B47A] bg-[#D2B47A] p-6 text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
                >
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#09090B]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </div>
                  <p className="mt-3 font-mono text-lg font-semibold text-[#09090B]">
                    {BRAND.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-[#09090B]/80">
                    Instant ride &amp; tour quotes
                  </p>
                </a>
              </div>
            </div>
          </div>

          {/* Right Location & Corridor Card */}
          <div className="lg:col-span-6 flex flex-col justify-between border border-[#D2B47A]/25 bg-[#09090B] p-6 sm:p-10">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D2B47A]">
                  Konkan · Maharashtra · Goa
                </span>
                <span className="font-mono text-xs text-[#9D9689]">PIN 415721</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF7F0]">
                Shringartali, Guhagar — Coastal Dispatch Hub
              </h3>

              <p className="text-sm leading-relaxed text-[#D8D2C5]">
                Strategically located near Chiplun and Guhagar in Ratnagiri district, our
                dispatch base enables rapid vehicle deployment across coastal Konkan villages,
                resorts, railway stations, and expressway links toward Mumbai, Navi Mumbai,
                Thane, Pune, and Goa.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-white/10 py-5 text-xs">
                <div>
                  <dt className="font-mono uppercase tracking-[0.14em] text-[#9D9689]">
                    Primary Konkan Base
                  </dt>
                  <dd className="mt-1 text-sm text-[#FAF7F0]">
                    Guhagar · Chiplun · Ratnagiri
                  </dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.14em] text-[#9D9689]">
                    Airport Hubs Covered
                  </dt>
                  <dd className="mt-1 text-sm text-[#FAF7F0]">
                    Mumbai T1 &amp; T2 · Pune Airport
                  </dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.14em] text-[#9D9689]">
                    MMR Pickups
                  </dt>
                  <dd className="mt-1 text-sm text-[#FAF7F0]">
                    Mumbai, Navi Mumbai, Thane, Dombivli, Kalyan, Badlapur
                  </dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.14em] text-[#9D9689]">
                    Outstation Reach
                  </dt>
                  <dd className="mt-1 text-sm text-[#FAF7F0]">
                    Satara, Kolhapur, Pandharpur, Solapur, Goa, Malvan, Alibag, Shirdi
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BRAND.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#D2B47A]/50 bg-[#121216] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF7F0] transition-colors hover:border-[#D2B47A] hover:text-[#E7CFA0]"
              >
                <Navigation className="h-4 w-4 text-[#D2B47A]" aria-hidden="true" />
                <span>Directions to Shringartali Office</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#D2B47A] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
