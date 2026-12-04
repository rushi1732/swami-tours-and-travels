"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  MapPin,
  ChevronDown,
  MessageCircle,
  ArrowUpRight,
  Car,
} from "lucide-react";
import { TOUR_PACKAGES, TourPackage } from "@/data/travelData";
import { buildPackageBookingMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

type PackageVehicleChoice = "wagonr" | "ertiga";

interface PackagesSectionProps {
  defaultExpandAll?: boolean;
  isStandalonePage?: boolean;
}

export function PackagesSection({
  defaultExpandAll = false,
  isStandalonePage = false,
}: PackagesSectionProps) {
  const [selectedVehicleByPkg, setSelectedVehicleByPkg] = useState<
    Record<string, PackageVehicleChoice>
  >({});
  const [expandedItinerary, setExpandedItinerary] = useState<Record<string, boolean>>(() => {
    if (!defaultExpandAll) return { [TOUR_PACKAGES[0].id]: true };
    const init: Record<string, boolean> = {};
    TOUR_PACKAGES.forEach((p) => {
      init[p.id] = true;
    });
    return init;
  });

  const getVehicleChoice = (pkgId: string): PackageVehicleChoice =>
    selectedVehicleByPkg[pkgId] ?? "ertiga";

  const toggleItinerary = (pkgId: string) => {
    setExpandedItinerary((prev) => ({
      ...prev,
      [pkgId]: !prev[pkgId],
    }));
  };

  const renderPackageCard = (pkg: TourPackage, index: number) => {
    const choice = getVehicleChoice(pkg.id);
    const activePrice = choice === "wagonr" ? pkg.wagonrPrice : pkg.ertigaPrice;
    const activeVehicleLabel =
      choice === "wagonr"
        ? "Maruti Suzuki WagonR (Superior White Edition · 4+1)"
        : "Maruti Suzuki Ertiga (Pearl Midnight Black · 6+1)";

    const waUrl = buildWhatsAppUrl(
      buildPackageBookingMessage({
        packageName: pkg.name,
        duration: pkg.duration,
        pickup: pkg.pickup,
        vehicleLabel: activeVehicleLabel,
        price: activePrice,
      })
    );

    const isOpen = !!expandedItinerary[pkg.id];
    const panelId = `itinerary-panel-${pkg.id}`;

    return (
      <article
        key={pkg.id}
        id={pkg.id}
        className="group flex flex-col border border-[#D2B47A]/20 bg-[#121216] transition-colors duration-300 hover:border-[#D2B47A]/50"
      >
        {/* Top Package Photography */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#09090B]">
          <Image
            src={pkg.image}
            alt={pkg.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/20 to-transparent"
          />
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="border border-[#D2B47A]/40 bg-[#09090B]/85 px-3 py-1 font-mono text-[11px] tracking-[0.16em] uppercase text-[#E7CFA0] backdrop-blur-sm">
              Tour 0{index + 1}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#D2B47A] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase text-[#09090B]">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {pkg.duration}
            </span>
          </div>
        </div>

        {/* Package Content */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.12em] uppercase text-[#D2B47A]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Pickup: {pkg.pickup}</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#FAF7F0]">
              {pkg.name}
            </h3>

            <p className="text-sm leading-relaxed text-[#D8D2C5]">{pkg.overview}</p>

            {/* Destinations Tag List */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {pkg.destinations.map((dest) => (
                <span
                  key={dest}
                  className="border border-white/10 bg-[#09090B]/60 px-2.5 py-1 text-[11px] text-[#D8D2C5]"
                >
                  {dest}
                </span>
              ))}
            </div>
          </div>

          {/* Vehicle-Wise Exact Pricing Selector */}
          <div className="space-y-4 border-t border-[#D2B47A]/20 pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9D9689]">
              Select Vehicle Tier for Instant WhatsApp Quote
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedVehicleByPkg((prev) => ({ ...prev, [pkg.id]: "wagonr" }))
                }
                aria-pressed={choice === "wagonr"}
                className={`flex flex-col items-start border p-3.5 text-left transition-all ${
                  choice === "wagonr"
                    ? "border-[#D2B47A] bg-[#D2B47A]/12 text-[#FAF7F0]"
                    : "border-white/15 bg-[#09090B]/60 text-[#9D9689] hover:border-[#D2B47A]/50"
                }`}
              >
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D2B47A]">
                  <Car className="h-3 w-3" aria-hidden="true" />
                  WagonR (4+1)
                </span>
                <span className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#FAF7F0]">
                  {pkg.wagonrPrice}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedVehicleByPkg((prev) => ({ ...prev, [pkg.id]: "ertiga" }))
                }
                aria-pressed={choice === "ertiga"}
                className={`flex flex-col items-start border p-3.5 text-left transition-all ${
                  choice === "ertiga"
                    ? "border-[#D2B47A] bg-[#D2B47A]/12 text-[#FAF7F0]"
                    : "border-white/15 bg-[#09090B]/60 text-[#9D9689] hover:border-[#D2B47A]/50"
                }`}
              >
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D2B47A]">
                  <Car className="h-3 w-3" aria-hidden="true" />
                  Ertiga (6+1)
                </span>
                <span className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#FAF7F0]">
                  {pkg.ertigaPrice}
                </span>
              </button>
            </div>

            {/* Expandable Day-by-Day Itinerary Disclosure */}
            <div className="border border-white/10 bg-[#09090B]/60">
              <button
                type="button"
                onClick={() => toggleItinerary(pkg.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-[46px] w-full items-center justify-between px-4 py-2.5 text-left text-xs font-medium tracking-[0.12em] uppercase text-[#E7CFA0] hover:bg-white/[0.03]"
              >
                <span>{isOpen ? "Hide Day-by-Day Itinerary" : "View Day-by-Day Itinerary"}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                id={panelId}
                hidden={!isOpen}
                className="border-t border-white/10 px-4 py-4 space-y-3.5"
              >
                {pkg.itinerary.map((step) => (
                  <div key={step.day} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D2B47A]">
                        {step.day}
                      </span>
                      <span className="text-xs font-semibold text-[#FAF7F0]">
                        — {step.title}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#9D9689]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual WhatsApp Booking CTA */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#D2B47A] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B] transition-colors hover:bg-[#E7CFA0]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                Book {choice === "wagonr" ? "WagonR" : "Ertiga"} · {activePrice}
              </span>
            </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="relative bg-[#09090B] py-20 sm:py-28 border-t border-[#D2B47A]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#D2B47A]/20 pb-10">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#D2B47A]">
              04 · Curated Tour Packages
            </p>
            <h2
              id="packages-heading"
              className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#FAF7F0]"
            >
              Signature Maharashtra &amp; Goa Circuits
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#D8D2C5]">
              Thoughtfully planned multi-day departures departing from{" "}
              <strong className="font-medium text-[#E7CFA0]">
                Guhagar / Chiplun / Ratnagiri
              </strong>{" "}
              with transparent WagonR and Ertiga pricing.
            </p>
          </div>

          <div className="border border-[#D2B47A]/30 bg-[#121216] px-4 py-3 text-xs text-[#D8D2C5]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#D2B47A]">
              Fixed Departure Zone
            </span>
            <span className="mt-0.5 block font-medium text-[#FAF7F0]">
              Pickup: Guhagar / Chiplun / Ratnagiri
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {TOUR_PACKAGES.map((pkg, idx) => renderPackageCard(pkg, idx))}
        </div>

        {!isStandalonePage && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/packages"
              className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#D2B47A]/40 px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#E7CFA0] transition-colors hover:bg-[#D2B47A] hover:text-[#09090B]"
            >
              <span>View Detailed Package Itineraries</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
