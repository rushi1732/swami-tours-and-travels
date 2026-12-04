"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LayoutGroup, motion } from "motion/react";
import {
  Users,
  Wind,
  Luggage,
  Armchair,
  MessageCircle,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { FLEET_VEHICLES, FleetVehicle } from "@/data/travelData";
import { buildVehicleBookingMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FleetFilter = "all" | "cars" | "coaches";

interface FleetSectionProps {
  onSelectVehicleForBooking?: (vehicleName: string) => void;
  showComparisonTable?: boolean;
  isStandalonePage?: boolean;
}

export function FleetSection({
  onSelectVehicleForBooking,
  showComparisonTable = false,
  isStandalonePage = false,
}: FleetSectionProps) {
  const [filter, setFilter] = useState<FleetFilter>("all");
  const sectionRef = useRef<HTMLElement>(null);

  const filteredVehicles = FLEET_VEHICLES.filter((v) => {
    if (filter === "cars") return v.id === "ertiga" || v.id === "wagonr";
    if (filter === "coaches") return v.id === "traveller-20" || v.id === "traveller-26";
    return true;
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".fleet-reveal-item").forEach((item) => {
          gsap.from(item, {
            y: 28,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>(".fleet-image-curtain").forEach((curtain) => {
          gsap.from(curtain, {
            clipPath: "inset(10% 0% 10% 0%)",
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: curtain,
              start: "top 85%",
              once: true,
            },
          });
        });
      });
    },
    { scope: sectionRef, dependencies: [filter] }
  );

  const handleConfigureClick = (vehicle: FleetVehicle) => {
    const label = `${vehicle.name} — ${vehicle.edition} (${vehicle.capacity}, ${vehicle.rate})`;
    if (onSelectVehicleForBooking) {
      onSelectVehicleForBooking(label);
      const el = document.getElementById("booking");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="fleet"
      ref={sectionRef}
      aria-labelledby="fleet-heading"
      className="relative bg-[#09090B] py-20 sm:py-28 border-t border-[#D2B47A]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#D2B47A]/20 pb-10">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#D2B47A]">
              01 · Private Fleet Showcase
            </p>
            <h2
              id="fleet-heading"
              className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#FAF7F0]"
            >
              Curated Vehicles for Every Mile
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#9D9689]">
              From agile city transfers and Pearl Midnight Black family MPVs to high-deck
              executive Tempo Travellers — every vehicle is maintained for highway composure
              across Konkan, Maharashtra, and Goa.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <LayoutGroup id="fleet-category-tabs">
            <div
              role="tablist"
              aria-label="Filter fleet by vehicle type"
              className="inline-flex flex-wrap border border-[#D2B47A]/25 bg-[#121216] p-1"
            >
              {[
                { key: "all" as const, label: "All Vehicles (4)" },
                { key: "cars" as const, label: "Cars & MPVs" },
                { key: "coaches" as const, label: "Tempo Travellers" },
              ].map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.key)}
                    className={`relative min-h-[44px] px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
                      active ? "text-[#09090B]" : "text-[#D8D2C5] hover:text-[#FAF7F0]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="fleet-tab-bg"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#D2B47A]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Fleet Editorial Showcase */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          {filteredVehicles.map((vehicle, index) => {
            const isReversed = index % 2 === 1;
            const waUrl = buildWhatsAppUrl(
              buildVehicleBookingMessage({
                vehicleName: vehicle.name,
                edition: vehicle.edition,
                capacity: vehicle.capacity,
                rate: vehicle.rate,
              })
            );
            const bookingValue = `${vehicle.name} — ${vehicle.edition} (${vehicle.capacity}, ${vehicle.rate})`;

            return (
              <article
                key={vehicle.id}
                className="fleet-reveal-item group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 border-b border-white/10 pb-14 last:border-b-0 last:pb-0"
              >
                {/* Vehicle Image Frame */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="fleet-image-curtain relative aspect-video overflow-hidden border border-[#D2B47A]/20 bg-[#121216]">
                    <Image
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                      <span className="border border-[#D2B47A]/40 bg-[#09090B]/85 px-3 py-1 font-mono text-[11px] tracking-[0.16em] uppercase text-[#E7CFA0] backdrop-blur-sm">
                        {vehicle.edition}
                      </span>
                      <span className="bg-[#D2B47A] px-3.5 py-1 font-mono text-sm font-semibold tracking-wide text-[#09090B]">
                        {vehicle.rate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vehicle Spec Plate */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#D2B47A]">
                      {vehicle.category} · 0{index + 1}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#FAF7F0]">
                      {vehicle.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium tracking-wide text-[#E7CFA0]">
                      {vehicle.edition}
                    </p>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D8D2C5]">
                      {vehicle.summary}
                    </p>
                  </div>

                  {/* Verified Vehicle Spec Grid */}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-y border-[#D2B47A]/20 py-5 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9D9689]">
                          Capacity
                        </dt>
                        <dd className="text-[#FAF7F0] font-medium">{vehicle.capacity}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Wind className="mt-0.5 h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9D9689]">
                          Cabin Comfort
                        </dt>
                        <dd className="text-[#FAF7F0] font-medium">{vehicle.climateControl}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Luggage className="mt-0.5 h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9D9689]">
                          Luggage
                        </dt>
                        <dd className="text-[#FAF7F0] font-medium">{vehicle.luggageCapacity}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Armchair className="mt-0.5 h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9D9689]">
                          Seating
                        </dt>
                        <dd className="text-[#FAF7F0] font-medium">
                          {vehicle.seatingConfiguration}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  {/* Explicit Feature Chips */}
                  <ul className="space-y-2 text-xs text-[#D8D2C5]">
                    {vehicle.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2.5">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#D2B47A]" aria-hidden="true" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Rate + Booking CTAs */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#D2B47A] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Book on WhatsApp · {vehicle.rate}</span>
                    </a>

                    {onSelectVehicleForBooking ? (
                      <button
                        type="button"
                        onClick={() => handleConfigureClick(vehicle)}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#D2B47A]/40 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF7F0] transition-colors hover:border-[#D2B47A] hover:text-[#E7CFA0]"
                      >
                        <span>Configure Trip</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <Link
                        href={`/book?vehicle=${encodeURIComponent(bookingValue)}`}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#D2B47A]/40 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF7F0] transition-colors hover:border-[#D2B47A] hover:text-[#E7CFA0]"
                      >
                        <span>Configure Trip</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Optional Fleet Comparison Table (especially rich on /fleet page) */}
        {showComparisonTable && (
          <div className="mt-20 border border-[#D2B47A]/20 bg-[#121216] p-6 sm:p-8">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF7F0]">
              Fleet Specifications &amp; Tariff Overview
            </h3>
            <p className="mt-2 text-sm text-[#9D9689]">
              Direct outstation starting tariffs and seating capacities across our four fleet editions.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <caption className="visually-hidden">
                  Swami Tours and Travels fleet vehicle comparison
                </caption>
                <thead>
                  <tr className="border-b border-[#D2B47A]/25 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D2B47A]">
                    <th scope="col" className="py-3.5 pr-4">Vehicle &amp; Edition</th>
                    <th scope="col" className="py-3.5 px-4">Capacity</th>
                    <th scope="col" className="py-3.5 px-4">Climate &amp; Seating</th>
                    <th scope="col" className="py-3.5 px-4">Luggage Capacity</th>
                    <th scope="col" className="py-3.5 pl-4 text-right">Starting Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-[#D8D2C5]">
                  {FLEET_VEHICLES.map((v) => (
                    <tr key={v.id} className="hover:bg-white/[0.02]">
                      <th scope="row" className="py-4 pr-4 font-medium text-[#FAF7F0]">
                        {v.name}
                        <span className="block text-xs font-normal text-[#9D9689]">
                          {v.edition}
                        </span>
                      </th>
                      <td className="py-4 px-4">{v.capacity}</td>
                      <td className="py-4 px-4">
                        {v.climateControl} · {v.seatingConfiguration}
                      </td>
                      <td className="py-4 px-4">{v.luggageCapacity}</td>
                      <td className="py-4 pl-4 text-right font-mono font-semibold text-[#E7CFA0]">
                        {v.rate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!isStandalonePage && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/fleet"
              className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#D2B47A]/40 px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#E7CFA0] transition-colors hover:bg-[#D2B47A] hover:text-[#09090B]"
            >
              <span>View Full Fleet Comparison</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
