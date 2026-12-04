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
            y: 26,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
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
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="fleet"
      ref={sectionRef}
      aria-labelledby="fleet-heading"
      className="relative bg-[#0B0B0E] text-[#FAF7F0] py-20 sm:py-24"
    >
      <div className="chess-strip-obsidian absolute top-0 left-0 right-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-4">
        {/* Stacked Template Header Lockup */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#D4AB48]/30 pb-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#D4AB48]">
              01 · Private Fleet Lineup
            </p>
            <h2
              id="fleet-heading"
              className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#FFFFFF]"
            >
              <span className="block text-4xl sm:text-6xl font-normal">OUR</span>
              <span className="block text-2xl sm:text-3xl font-normal text-[#D4AB48] mt-1">
                FLEET
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#D8D2C5] pt-2">
              Explore our four well-kept vehicles — from agile city hatchbacks and Pearl
              Midnight Black MPVs to executive high-deck Force Tempo Travellers.
            </p>
          </div>

          <LayoutGroup id="fleet-category-tabs">
            <div
              role="tablist"
              aria-label="Filter fleet by vehicle type"
              className="inline-flex flex-wrap border border-[#D4AB48]/35 bg-[#141418] p-1"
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
                    className={`relative min-h-[44px] px-4 py-2 font-serif text-xs sm:text-sm tracking-[0.08em] uppercase transition-colors ${
                      active ? "text-[#0B0B0E] font-bold" : "text-[#D8D2C5] hover:text-[#FAF7F0]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="fleet-tab-bg"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#D4AB48]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Architectural Fleet Rows */}
        <div className="mt-14 space-y-14">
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
                className="fleet-reveal-item gold-top-notch group grid grid-cols-1 gap-8 bg-[#141418] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 shadow-[0_18px_45px_rgba(0,0,0,0.4)]"
              >
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-video overflow-hidden border border-[#D4AB48]/30 bg-[#0B0B0E]">
                    <Image
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      loading="lazy"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${
                        vehicle.id.startsWith("traveller")
                          ? "object-[50%_58%]"
                          : "object-center"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0E]/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3">
                      <span className="bg-[#0B0B0E]/90 border border-[#D4AB48]/45 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0CE76]">
                        {vehicle.edition}
                      </span>
                      <span className="bg-[#D4AB48] px-4 py-1.5 font-serif text-lg font-bold text-[#0B0B0E]">
                        {vehicle.rate}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#D4AB48]">
                      {vehicle.category} · 0{index + 1}
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl sm:text-4xl font-normal text-[#FFFFFF]">
                      {vehicle.name}
                    </h3>
                    <p className="mt-1 font-serif italic text-base text-[#F0CE76]">
                      {vehicle.edition}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#D8D2C5]">
                      {vehicle.summary}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-y border-[#D4AB48]/20 py-4 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AB48]" aria-hidden="true" />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9689]">
                          Capacity
                        </dt>
                        <dd className="text-[#FFFFFF] font-medium">{vehicle.capacity}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Wind className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AB48]" aria-hidden="true" />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9689]">
                          Climate
                        </dt>
                        <dd className="text-[#FFFFFF] font-medium">{vehicle.climateControl}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Luggage className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AB48]" aria-hidden="true" />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9689]">
                          Luggage
                        </dt>
                        <dd className="text-[#FFFFFF] font-medium">{vehicle.luggageCapacity}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Armchair className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AB48]" aria-hidden="true" />
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9689]">
                          Seating
                        </dt>
                        <dd className="text-[#FFFFFF] font-medium">
                          {vehicle.seatingConfiguration}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <ul className="space-y-1.5 text-xs text-[#D8D2C5]">
                    {vehicle.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#D4AB48]" aria-hidden="true" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-template-gold text-xs px-5 py-3"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Book · {vehicle.rate}</span>
                    </a>

                    {onSelectVehicleForBooking ? (
                      <button
                        type="button"
                        onClick={() => handleConfigureClick(vehicle)}
                        className="btn-template-ivory text-xs px-5 py-3"
                      >
                        <span>Configure Trip</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <Link
                        href={`/book?vehicle=${encodeURIComponent(bookingValue)}`}
                        className="btn-template-ivory text-xs px-5 py-3"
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

        {showComparisonTable && (
          <div className="mt-16 gold-top-notch bg-[#141418] p-6 sm:p-8">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
              Fleet Specifications &amp; Starting Tariffs
            </h3>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <caption className="visually-hidden">
                  Swami Tours and Travels fleet vehicle comparison
                </caption>
                <thead>
                  <tr className="border-b border-[#D4AB48]/35 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4AB48]">
                    <th scope="col" className="py-3.5 pr-4">Vehicle &amp; Edition</th>
                    <th scope="col" className="py-3.5 px-4">Capacity</th>
                    <th scope="col" className="py-3.5 px-4">Climate &amp; Seating</th>
                    <th scope="col" className="py-3.5 px-4">Luggage Capacity</th>
                    <th scope="col" className="py-3.5 pl-4 text-right">Starting Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-[#D8D2C5]">
                  {FLEET_VEHICLES.map((v) => (
                    <tr key={v.id} className="hover:bg-white/[0.03]">
                      <th scope="row" className="py-4 pr-4 font-medium text-[#FFFFFF]">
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
                      <td className="py-4 pl-4 text-right font-mono font-semibold text-[#F0CE76]">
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
          <div className="mt-12 flex justify-center">
            <Link href="/fleet" className="btn-template-ivory px-7 py-3 text-sm">
              <span>Full Fleet Specifications</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
