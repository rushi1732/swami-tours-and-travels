"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGroup, motion } from "motion/react";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  DESTINATION_HIGHLIGHTS,
  PICKUP_LOCATIONS,
  DROP_LOCATIONS,
  EXTRA_DROP_LOCATIONS,
} from "@/data/travelData";

type RegionFilter =
  | "All"
  | "Konkan Coast"
  | "Mumbai & MMR"
  | "Pune & Highlands"
  | "Pilgrimage & Heritage"
  | "Goa Coast";

const REGIONS: RegionFilter[] = [
  "All",
  "Konkan Coast",
  "Mumbai & MMR",
  "Pune & Highlands",
  "Pilgrimage & Heritage",
  "Goa Coast",
];

interface DestinationsSectionProps {
  onSelectRouteForBooking?: (params: { pickup?: string; drop?: string }) => void;
  isStandalonePage?: boolean;
}

export function DestinationsSection({
  onSelectRouteForBooking,
  isStandalonePage = false,
}: DestinationsSectionProps) {
  const [activeRegion, setActiveRegion] = useState<RegionFilter>("All");
  const [selectedPickup, setSelectedPickup] = useState<string>("Guhagar");
  const [selectedDrop, setSelectedDrop] = useState<string>("Mumbai International Airport");

  const visibleHighlights =
    activeRegion === "All"
      ? DESTINATION_HIGHLIGHTS
      : DESTINATION_HIGHLIGHTS.filter((d) => d.region === activeRegion);

  const handleDispatchRoute = () => {
    if (onSelectRouteForBooking) {
      onSelectRouteForBooking({ pickup: selectedPickup, drop: selectedDrop });
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="relative bg-[#FFFFFF] text-[#5E5136] py-20 sm:py-24 border-t border-[#D4AB48]/35"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Stacked Template Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#ECE4D3] pb-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#C59B38]">
              03 · Pickup &amp; Drop Network
            </p>
            <h2
              id="destinations-heading"
              className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#5E5136]"
            >
              <span className="block text-4xl sm:text-6xl font-normal">PICKUP &amp; DROP</span>
              <span className="block text-2xl sm:text-3xl font-normal text-[#D4AB48] mt-1">
                DESTINATIONS
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#5E5136] pt-2">
              Serving 13 pickup locations across Konkan, Mumbai MMR &amp; Pune and 21 drop
              destinations extending to Satara, Kolhapur, Pandharpur, Solapur, Goa, Malvan,
              Alibag &amp; Shirdi.
            </p>
          </div>

          <LayoutGroup id="destinations-region-tabs">
            <div
              role="tablist"
              aria-label="Filter destination highlights by region"
              className="flex flex-wrap gap-1.5"
            >
              {REGIONS.map((region) => {
                const active = activeRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveRegion(region)}
                    className={`relative min-h-[42px] px-3.5 py-2 font-serif text-xs tracking-[0.08em] uppercase transition-colors border ${
                      active
                        ? "border-[#0B0B0E] text-[#FFFFFF] font-bold"
                        : "border-[#DCD6CA] text-[#5E5136] hover:border-[#D4AB48]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dest-region-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#0B0B0E]"
                      />
                    )}
                    <span className="relative z-10">{region}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Template thumb-pad4 Signature Gold Caption Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleHighlights.map((item) => {
            const defaultDrop =
              item.id === "goa-malvan-alibag"
                ? "Goa"
                : item.id === "satara-mahabaleshwar"
                ? "Satara"
                : item.id === "pilgrimage-circuit"
                ? "Shirdi"
                : item.id === "airports"
                ? "Mumbai International Airport"
                : item.id === "mumbai-mmr"
                ? "Mumbai"
                : "Guhagar";

            return (
              <article
                key={item.id}
                className="group flex flex-col bg-[#D9B14A] text-[#0B0B0E] transition-transform duration-300 hover:-translate-y-1 shadow-[0_10px_28px_rgba(11,11,14,0.08)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0B0E]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0B0B0E]/80">
                      {item.serviceType} · {item.routeNote}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-normal uppercase text-[#FFFFFF]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FFFFFF]/95">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/25">
                    {onSelectRouteForBooking ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDrop(defaultDrop);
                          onSelectRouteForBooking({
                            pickup: selectedPickup,
                            drop: defaultDrop,
                          });
                          document
                            .getElementById("booking")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="btn-template-ivory w-full text-xs py-2.5"
                      >
                        <span>Book {defaultDrop} Route</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <Link
                        href={`/book?drop=${encodeURIComponent(defaultDrop)}`}
                        className="btn-template-ivory w-full text-xs py-2.5"
                      >
                        <span>Book {defaultDrop} Route</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Pickup & Drop Route Builder Matrix */}
        <div className="mt-14 gold-top-notch bg-[#0B0B0E] text-[#FAF7F0] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Pickup 13 */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#D4AB48]/25 pb-3">
                <h3 className="font-serif text-2xl uppercase text-[#FFFFFF]">
                  Pickup Locations
                </h3>
                <span className="font-mono text-xs text-[#D4AB48]">
                  {PICKUP_LOCATIONS.length} Zones
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PICKUP_LOCATIONS.map((loc) => {
                  const active = selectedPickup === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setSelectedPickup(loc)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#D4AB48] bg-[#D4AB48] text-[#0B0B0E] font-bold"
                          : "border-white/15 bg-[#141418] text-[#D8D2C5] hover:border-[#D4AB48]/70"
                      }`}
                    >
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{loc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drop 21 */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between border-b border-[#D4AB48]/25 pb-3">
                <h3 className="font-serif text-2xl uppercase text-[#FFFFFF]">
                  Drop Locations
                </h3>
                <span className="font-mono text-xs text-[#D4AB48]">
                  {DROP_LOCATIONS.length} Destinations
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {DROP_LOCATIONS.map((loc) => {
                  const active = selectedDrop === loc;
                  const isExtended = (EXTRA_DROP_LOCATIONS as readonly string[]).includes(
                    loc
                  );
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setSelectedDrop(loc)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#D4AB48] bg-[#D4AB48] text-[#0B0B0E] font-bold"
                          : isExtended
                          ? "border-[#D4AB48]/45 bg-[#1B1B21] text-[#F0CE76] hover:border-[#D4AB48]"
                          : "border-white/15 bg-[#141418] text-[#D8D2C5] hover:border-[#D4AB48]/70"
                      }`}
                    >
                      <CheckCircle2
                        className={`h-3 w-3 shrink-0 ${
                          active ? "text-[#0B0B0E]" : "text-[#D4AB48]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{loc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#D4AB48]/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4AB48]">
                Selected Route Preview
              </p>
              <p className="font-serif text-xl sm:text-2xl text-[#FFFFFF]">
                {selectedPickup}{" "}
                <span className="text-[#D4AB48] mx-2" aria-hidden="true">
                  →
                </span>{" "}
                {selectedDrop}
              </p>
            </div>

            {onSelectRouteForBooking ? (
              <button
                type="button"
                onClick={handleDispatchRoute}
                className="btn-template-gold text-xs px-6 py-3"
              >
                <span>Load Route Into Booking Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <Link
                href={`/book?pickup=${encodeURIComponent(
                  selectedPickup
                )}&drop=${encodeURIComponent(selectedDrop)}`}
                className="btn-template-gold text-xs px-6 py-3"
              >
                <span>Proceed With This Route</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {!isStandalonePage && (
            <Link href="/destinations" className="btn-template-gold px-7 py-3 text-sm">
              <span>Explore Full Route Network</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <Link href="/routes" className="btn-template-ivory border border-[#D4AB48]/50 px-7 py-3 text-sm">
            <span>Browse All City-to-City Routes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
