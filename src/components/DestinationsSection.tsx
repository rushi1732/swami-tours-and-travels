"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGroup, motion } from "motion/react";
import { MapPin, ArrowRight, Compass, CheckCircle2 } from "lucide-react";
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
      className="relative bg-[#F5F0E6] text-[#111115] py-20 sm:py-28 border-t border-[#111115]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header & Interactive Region Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#111115]/15 pb-10">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#8B6D38]">
              03 · Pickup &amp; Drop Network
            </p>
            <h2
              id="destinations-heading"
              className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#111115]"
            >
              Across Konkan, Maharashtra &amp; Goa
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#383530]">
              Dedicated pickups from 13 coastal, metropolitan, and airport zones with drops
              extending to 21 destinations — from Guhagar and Chiplun to Mumbai, Pune,
              Shirdi, Kolhapur, and Goa.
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
                    className={`relative min-h-[42px] px-3.5 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors border ${
                      active
                        ? "border-[#111115] text-[#FAF7F0]"
                        : "border-[#111115]/15 text-[#383530] hover:border-[#8B6D38]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dest-region-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#111115]"
                      />
                    )}
                    <span className="relative z-10">{region}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Regional Photography Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleHighlights.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col border border-[#111115]/12 bg-[#FAF7F0] transition-all duration-300 hover:border-[#8B6D38]/60 hover:shadow-[0_20px_45px_rgba(17,17,21,0.08)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#121216]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-flex items-center gap-1.5 bg-[#09090B]/85 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#E7CFA0] backdrop-blur-sm">
                    <Compass className="h-3 w-3" aria-hidden="true" />
                    {item.serviceType}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8B6D38]">
                    {item.tagline}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#111115]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#383530]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#111115]/10 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[11px] text-[#383530]">{item.routeNote}</span>
                  {onSelectRouteForBooking ? (
                    <button
                      type="button"
                      onClick={() => {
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
                        setSelectedDrop(defaultDrop);
                        onSelectRouteForBooking({ pickup: selectedPickup, drop: defaultDrop });
                        document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-[#8B6D38] hover:text-[#111115] transition-colors py-1"
                    >
                      <span>Select</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <Link
                      href="/book"
                      className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-[#8B6D38] hover:text-[#111115] transition-colors py-1"
                    >
                      <span>Book Route</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Pickup & Drop Route Matrix */}
        <div className="mt-14 border border-[#111115]/15 bg-[#09090B] text-[#FAF7F0] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Pickup 13 */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#D2B47A]/20 pb-3">
                <h3 className="font-serif text-2xl text-[#FAF7F0]">
                  Pickup Locations
                </h3>
                <span className="font-mono text-xs text-[#D2B47A]">
                  {PICKUP_LOCATIONS.length} Zones
                </span>
              </div>
              <p className="text-xs text-[#9D9689]">
                Select any pickup zone below to preview your custom route:
              </p>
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
                          ? "border-[#D2B47A] bg-[#D2B47A] text-[#09090B] font-semibold"
                          : "border-white/15 bg-[#121216] text-[#D8D2C5] hover:border-[#D2B47A]/60"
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
              <div className="flex items-center justify-between border-b border-[#D2B47A]/20 pb-3">
                <h3 className="font-serif text-2xl text-[#FAF7F0]">
                  Drop Locations
                </h3>
                <span className="font-mono text-xs text-[#D2B47A]">
                  {DROP_LOCATIONS.length} Destinations
                </span>
              </div>
              <p className="text-xs text-[#9D9689]">
                Includes all 13 pickup points plus 8 extended Maharashtra &amp; Goa destinations:
              </p>
              <div className="flex flex-wrap gap-2">
                {DROP_LOCATIONS.map((loc) => {
                  const active = selectedDrop === loc;
                  const isExtended = (EXTRA_DROP_LOCATIONS as readonly string[]).includes(loc);
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setSelectedDrop(loc)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-[#D2B47A] bg-[#D2B47A] text-[#09090B] font-semibold"
                          : isExtended
                          ? "border-[#D2B47A]/40 bg-[#19191F] text-[#E7CFA0] hover:border-[#D2B47A]"
                          : "border-white/15 bg-[#121216] text-[#D8D2C5] hover:border-[#D2B47A]/60"
                      }`}
                    >
                      <CheckCircle2
                        className={`h-3 w-3 shrink-0 ${
                          active ? "text-[#09090B]" : "text-[#D2B47A]"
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

          {/* Interactive Route Bar */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[#D2B47A]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D2B47A]">
                Selected Route Preview
              </p>
              <p className="font-serif text-xl sm:text-2xl text-[#FAF7F0]">
                {selectedPickup}{" "}
                <span className="text-[#D2B47A] mx-2" aria-hidden="true">
                  →
                </span>{" "}
                {selectedDrop}
              </p>
            </div>

            {onSelectRouteForBooking ? (
              <button
                type="button"
                onClick={handleDispatchRoute}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#D2B47A] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
              >
                <span>Load Route Into Booking Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <Link
                href={`/book?pickup=${encodeURIComponent(
                  selectedPickup
                )}&drop=${encodeURIComponent(selectedDrop)}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#D2B47A] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
              >
                <span>Proceed With This Route</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {!isStandalonePage && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/destinations"
              className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#111115]/30 px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#111115] transition-colors hover:bg-[#111115] hover:text-[#FAF7F0]"
            >
              <span>Explore Full Route Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
