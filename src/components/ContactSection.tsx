import React from "react";
import { MapPin, Phone, MessageCircle, Navigation, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to enquire about vehicle availability and directions.`
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#FAF7F0] text-[#5E5136] py-20 sm:py-24 border-t border-[#D4AB48]/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Information matching Template index-4 info block */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#C59B38]">
              07 · Contact Us
            </p>
            <h2
              id="contact-heading"
              className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#5E5136]"
            >
              <span className="block text-4xl sm:text-5xl font-normal">CONTACT</span>
              <span className="block text-2xl sm:text-3xl font-normal text-[#D4AB48] mt-1">
                HEAD OFFICE
              </span>
            </h2>

            <div className="space-y-5 pt-2">
              <div>
                <h3 className="font-serif text-xl text-[#D4AB48] mb-1">Address:</h3>
                <p className="text-base leading-relaxed text-[#2A2620]">{BRAND.address}</p>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#D4AB48] mb-1">Phone &amp; WhatsApp:</h3>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 font-serif text-2xl text-[#2A2620] hover:text-[#C59B38] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-template-gold text-xs px-5 py-3"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={BRAND.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-template-ivory border border-[#D4AB48]/40 text-xs px-5 py-3"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Office Dispatch Hub Card */}
          <div className="lg:col-span-7 gold-top-notch bg-[#0B0B0E] text-[#FAF7F0] p-6 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4AB48]">
                  Shringartali Dispatch Base
                </span>
                <span className="font-mono text-xs text-[#9D9689]">PIN 415721</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
                Guhagar · Chiplun · Ratnagiri · Maharashtra &amp; Goa
              </h3>
              <p className="text-sm leading-relaxed text-[#D8D2C5]">
                Need an early-morning airport drop, outstation family Ertiga, local WagonR,
                or 20+1 / 26+1 Tempo Traveller charter? Tap below for direct directions or
                immediate WhatsApp coordination.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="border border-white/10 bg-[#141418] p-4">
                  <p className="font-mono uppercase tracking-[0.14em] text-[#D4AB48]">
                    Phone Desk
                  </p>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-1.5 block font-mono text-base text-[#FFFFFF] hover:text-[#F0CE76]"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
                <div className="border border-white/10 bg-[#141418] p-4">
                  <p className="font-mono uppercase tracking-[0.14em] text-[#D4AB48]">
                    Office Pin
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#FFFFFF]">
                    <MapPin className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
                    <span>Shringartali, Guhagar</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/15 flex flex-wrap gap-3">
              <a
                href={BRAND.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-template-gold text-xs px-5 py-3"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Open Directions on Google Maps</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
