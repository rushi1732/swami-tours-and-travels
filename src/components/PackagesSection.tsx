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
  const [expandedItinerary, setExpandedItinerary] = useState<Record<string, boolean>>(
    () => {
      if (!defaultExpandAll) return { [TOUR_PACKAGES[0].id]: true };
      const init: Record<string, boolean> = {};
      TOUR_PACKAGES.forEach((p) => {
        init[p.id] = true;
      });
      return init;
    }
  );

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
        className="gold-top-notch group flex flex-col bg-[#141418] text-[#FAF7F0] shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0B0E]">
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
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/20 to-transparent"
          />
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="bg-[#0B0B0E]/85 border border-[#D4AB48]/45 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0CE76]">
              Package 0{index + 1}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#D4AB48] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B0B0E]">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {pkg.duration}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-6">
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.12em] uppercase text-[#D4AB48]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Pickup: {pkg.pickup}</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FFFFFF]">
              {pkg.name}
            </h3>

            <p className="text-sm leading-relaxed text-[#D8D2C5]">{pkg.overview}</p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {pkg.destinations.map((dest) => (
                <span
                  key={dest}
                  className="border border-white/15 bg-[#0B0B0E]/70 px-2.5 py-1 text-[11px] text-[#D8D2C5]"
                >
                  {dest}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4 border-t border-[#D4AB48]/20 pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9D9689]">
              Choose Vehicle Tier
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
                    ? "border-[#D4AB48] bg-[#D4AB48]/15 text-[#FFFFFF]"
                    : "border-white/15 bg-[#0B0B0E]/60 text-[#9D9689] hover:border-[#D4AB48]/60"
                }`}
              >
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4AB48]">
                  <Car className="h-3 w-3" aria-hidden="true" />
                  WagonR (4+1)
                </span>
                <span className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#FFFFFF]">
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
                    ? "border-[#D4AB48] bg-[#D4AB48]/15 text-[#FFFFFF]"
                    : "border-white/15 bg-[#0B0B0E]/60 text-[#9D9689] hover:border-[#D4AB48]/60"
                }`}
              >
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4AB48]">
                  <Car className="h-3 w-3" aria-hidden="true" />
                  Ertiga (6+1)
                </span>
                <span className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                  {pkg.ertigaPrice}
                </span>
              </button>
            </div>

            <div className="border border-white/15 bg-[#0B0B0E]/65">
              <button
                type="button"
                onClick={() => toggleItinerary(pkg.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-[46px] w-full items-center justify-between px-4 py-2.5 text-left font-serif text-xs uppercase tracking-[0.12em] text-[#F0CE76] hover:bg-white/[0.04]"
              >
                <span>
                  {isOpen ? "Hide Day-by-Day Itinerary" : "View Day-by-Day Itinerary"}
                </span>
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
                className="border-t border-white/10 px-4 py-4 space-y-3"
              >
                {pkg.itinerary.map((step) => (
                  <div key={step.day} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4AB48]">
                        {step.day}
                      </span>
                      <span className="text-xs font-semibold text-[#FFFFFF]">
                        — {step.title}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#9D9689]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-template-gold w-full text-xs"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                Book {choice === "wagonr" ? "WagonR" : "Ertiga"} Package · {activePrice}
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
      className="relative bg-[#0B0B0E] py-20 sm:py-24 border-t border-[#D4AB48]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#D4AB48]/25 pb-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#D4AB48]">
              04 · Curated Tour Packages
            </p>
            <h2
              id="packages-heading"
              className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#FFFFFF]"
            >
              <span className="block text-4xl sm:text-6xl font-normal">POPULAR TOUR</span>
              <span className="block text-2xl sm:text-3xl font-normal text-[#D4AB48] mt-1">
                PACKAGES
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#D8D2C5] pt-2">
              Departing from{" "}
              <strong className="font-semibold text-[#F0CE76]">
                Guhagar / Chiplun / Ratnagiri
              </strong>{" "}
              with transparent WagonR and Ertiga package pricing.
            </p>
          </div>

          <div className="border border-[#D4AB48]/40 bg-[#141418] px-5 py-3 text-xs text-[#D8D2C5]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4AB48]">
              All-Inclusive Pickup Zone
            </span>
            <span className="mt-0.5 block font-serif text-base text-[#FFFFFF]">
              Guhagar / Chiplun / Ratnagiri
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {TOUR_PACKAGES.map((pkg, idx) => renderPackageCard(pkg, idx))}
        </div>

        {!isStandalonePage && (
          <div className="mt-12 flex justify-center">
            <Link href="/packages" className="btn-template-ivory px-7 py-3 text-sm">
              <span>View Complete Package Catalogue</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
