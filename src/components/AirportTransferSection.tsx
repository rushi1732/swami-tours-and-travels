"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plane, Clock, Luggage, MessageCircle, ArrowRight } from "lucide-react";
import { AIRPORT_HUBS, AirportHub } from "@/data/travelData";
import { buildAirportBookingMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface AirportTransferSectionProps {
  onSelectAirportRoute?: (params: { pickup?: string; drop?: string }) => void;
}

export function AirportTransferSection({
  onSelectAirportRoute,
}: AirportTransferSectionProps) {
  const handleAirportPreset = (hub: AirportHub, direction: "Pickup" | "Drop") => {
    if (onSelectAirportRoute) {
      if (direction === "Pickup") {
        onSelectAirportRoute({ pickup: hub.pickupLocationValue, drop: "Guhagar" });
      } else {
        onSelectAirportRoute({ pickup: "Guhagar", drop: hub.dropLocationValue });
      }
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="airport-transfers"
      aria-labelledby="airport-heading"
      className="relative bg-[#141418] text-[#FAF7F0] py-20 sm:py-24 border-t border-[#D4AB48]/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#D4AB48]">
              02 · Terminal Transfers
            </p>
            <h2
              id="airport-heading"
              className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#FFFFFF]"
            >
              <span className="block text-4xl sm:text-5xl font-normal">AIRPORT</span>
              <span className="block text-2xl sm:text-3xl font-normal text-[#D4AB48] mt-1">
                TRANSFERS
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#D8D2C5]">
              Reliable, punctual airport transfers connecting{" "}
              <strong className="font-semibold text-[#FFFFFF]">
                Mumbai Domestic Airport, Mumbai International Airport &amp; Pune Airport
              </strong>{" "}
              with Guhagar, Chiplun, Ratnagiri, Mumbai MMR, and beyond.
            </p>

            <div className="relative aspect-video overflow-hidden border border-[#D4AB48]/35 bg-[#0B0B0E]">
              <Image
                src="/images/airport-transfer.jpg"
                alt="Chauffeur-driven black MPV waiting beneath an illuminated airport arrivals canopy at twilight"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                loading="lazy"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0E]/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0CE76]">
                <span>BOM T1 · BOM T2 · PNQ</span>
                <span>Punctual Terminal Service</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1 text-xs text-[#D8D2C5]">
              <div className="flex items-start gap-2.5 border-l-2 border-[#D4AB48] pl-3">
                <Clock className="h-4 w-4 shrink-0 text-[#D4AB48]" aria-hidden="true" />
                <span>Punctual departures aligned with flight timings</span>
              </div>
              <div className="flex items-start gap-2.5 border-l-2 border-[#D4AB48] pl-3">
                <Luggage className="h-4 w-4 shrink-0 text-[#D4AB48]" aria-hidden="true" />
                <span>Generous luggage room across sedans, MPVs &amp; coaches</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {AIRPORT_HUBS.map((hub) => {
              const pickupWa = buildWhatsAppUrl(
                buildAirportBookingMessage(hub.name, "Pickup")
              );

              return (
                <div
                  key={hub.id}
                  className="gold-top-notch bg-[#0B0B0E] p-6 sm:p-7 transition-colors hover:bg-[#101015]"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <Plane className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
                      <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#D4AB48]">
                        {hub.code}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FFFFFF]">
                      {hub.name}
                    </h3>
                    <p className="font-mono text-xs tracking-wide text-[#9D9689]">
                      Corridors: {hub.corridor}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#D8D2C5]">
                    {hub.highlight}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {onSelectAirportRoute ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleAirportPreset(hub, "Pickup")}
                          className="btn-template-gold text-xs px-4 py-2.5 min-h-[44px]"
                        >
                          <span>Book Pickup</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAirportPreset(hub, "Drop")}
                          className="btn-template-ivory text-xs px-4 py-2.5 min-h-[44px]"
                        >
                          <span>Book Drop</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          href={`/book?pickup=${encodeURIComponent(hub.pickupLocationValue)}`}
                          className="btn-template-gold text-xs px-4 py-2.5 min-h-[44px]"
                        >
                          <span>Book Pickup</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/book?drop=${encodeURIComponent(hub.dropLocationValue)}`}
                          className="btn-template-ivory text-xs px-4 py-2.5 min-h-[44px]"
                        >
                          <span>Book Drop</span>
                        </Link>
                      </>
                    )}

                    <a
                      href={pickupWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 font-serif text-xs uppercase tracking-[0.1em] text-[#F0CE76] hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Now</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
