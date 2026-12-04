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
      className="relative bg-[#121216] py-20 sm:py-28 border-t border-[#D2B47A]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Narrative & Photo */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#D2B47A]">
              02 · Punctual Airport Transfers
            </p>
            <h2
              id="airport-heading"
              className="font-serif text-3xl sm:text-5xl font-medium leading-tight text-[#FAF7F0]"
            >
              Seamless Arrivals &amp; Departures Across{" "}
              <span className="italic text-[#E7CFA0] font-normal">Mumbai &amp; Pune</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#D8D2C5]">
              Whether landing on an early-morning red-eye at Mumbai International Terminal or
              catching a domestic flight from Pune or Mumbai T1, our chauffeurs prioritize
              punctuality, composed highway driving, and ample cabin and luggage comfort.
            </p>

            <div className="relative aspect-video overflow-hidden border border-[#D2B47A]/25 bg-[#09090B]">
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
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-[#E7CFA0] font-mono tracking-[0.14em] uppercase">
                <span>BOM T1 · BOM T2 · PNQ</span>
                <span>24/7 Flight Coordination</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 text-xs text-[#D8D2C5]">
              <div className="flex items-start gap-2.5 border-l border-[#D2B47A]/40 pl-3">
                <Clock className="h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                <span>Punctual gate-side timing aligned with your flight arrival or check-in</span>
              </div>
              <div className="flex items-start gap-2.5 border-l border-[#D2B47A]/40 pl-3">
                <Luggage className="h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                <span>Dedicated luggage space across WagonR, Ertiga &amp; Tempo Travellers</span>
              </div>
            </div>
          </div>

          {/* Right 3 Airport Hub Panels */}
          <div className="lg:col-span-7 space-y-5">
            {AIRPORT_HUBS.map((hub) => {
              const pickupWa = buildWhatsAppUrl(
                buildAirportBookingMessage(hub.name, "Pickup")
              );
              const dropWa = buildWhatsAppUrl(
                buildAirportBookingMessage(hub.name, "Drop")
              );

              return (
                <div
                  key={hub.id}
                  className="border border-[#D2B47A]/20 bg-[#09090B]/70 p-6 sm:p-7 transition-colors duration-300 hover:border-[#D2B47A]/50"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <Plane className="h-4 w-4 text-[#D2B47A]" aria-hidden="true" />
                        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#D2B47A]">
                          {hub.code}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#FAF7F0]">
                        {hub.name}
                      </h3>
                      <p className="text-xs font-mono tracking-wide text-[#9D9689]">
                        Connected Corridors: {hub.corridor}
                      </p>
                    </div>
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
                          className="inline-flex min-h-[44px] items-center gap-2 bg-[#D2B47A] px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
                        >
                          <span>Book Airport Pickup</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAirportPreset(hub, "Drop")}
                          className="inline-flex min-h-[44px] items-center gap-2 border border-[#D2B47A]/35 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF7F0] transition-colors hover:border-[#D2B47A] hover:text-[#E7CFA0]"
                        >
                          <span>Book Airport Drop</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          href={`/book?pickup=${encodeURIComponent(hub.pickupLocationValue)}`}
                          className="inline-flex min-h-[44px] items-center gap-2 bg-[#D2B47A] px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
                        >
                          <span>Book Airport Pickup</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/book?drop=${encodeURIComponent(hub.dropLocationValue)}`}
                          className="inline-flex min-h-[44px] items-center gap-2 border border-[#D2B47A]/35 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF7F0] transition-colors hover:border-[#D2B47A] hover:text-[#E7CFA0]"
                        >
                          <span>Book Airport Drop</span>
                        </Link>
                      </>
                    )}

                    <a
                      href={pickupWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 text-xs font-medium tracking-[0.1em] uppercase text-[#E7CFA0] hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Now</span>
                    </a>
                    <span className="sr-only">
                      <a href={dropWa}>WhatsApp Airport Drop</a>
                    </span>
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
