import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ShieldCheck, Compass, Clock, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/travelData";

interface AboutSectionProps {
  isStandalonePage?: boolean;
}

export function AboutSection({ isStandalonePage = false }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#F5F0E6] text-[#111115] py-20 sm:py-28 border-t border-[#111115]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden border border-[#111115]/15 bg-[#121216]">
              <Image
                src="/images/dest-konkan-guhagar.jpg"
                alt="Golden coastal shoreline of Guhagar in Ratnagiri district, home base of Swami Tours and Travels"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B6D38]">
              Rooted in {BRAND.address}
            </p>
          </div>

          {/* Story & Service Ethos */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#8B6D38]">
              06 · About {BRAND.name}
            </p>
            <h2
              id="about-heading"
              className="font-serif text-3xl sm:text-5xl font-medium leading-tight text-[#111115]"
            >
              A Local Konkan Travel Partner Built on{" "}
              <span className="italic text-[#8B6D38] font-normal">Accountability</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#383530]">
              Based in Shringartali, Guhagar, Ratnagiri,{" "}
              <strong className="font-semibold text-[#111115]">{BRAND.name}</strong> serves
              families, temple pilgrims, airport passengers, and group travellers across
              Konkan, Mumbai, Pune, Maharashtra, and Goa. True to our promise —{" "}
              <em>&ldquo;{BRAND.tagline}&rdquo;</em> — every journey receives attentive
              personal coordination from pickup to arrival.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[#111115]/15 pt-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#111115] font-semibold text-sm">
                  <MapPin className="h-4 w-4 text-[#8B6D38]" aria-hidden="true" />
                  <span>Konkan Highway &amp; Ghat Expertise</span>
                </div>
                <p className="text-xs leading-relaxed text-[#383530]">
                  Deep local knowledge of Guhagar, Chiplun, Ratnagiri coastal roads, and
                  Western Ghats routes to Mumbai and Pune.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#111115] font-semibold text-sm">
                  <ShieldCheck className="h-4 w-4 text-[#8B6D38]" aria-hidden="true" />
                  <span>Verified Fleet Options</span>
                </div>
                <p className="text-xs leading-relaxed text-[#383530]">
                  Choose clearly between Maruti Suzuki WagonR, Maruti Suzuki Ertiga, and
                  20+1 or 26+1 Force Tempo Travellers.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#111115] font-semibold text-sm">
                  <Clock className="h-4 w-4 text-[#8B6D38]" aria-hidden="true" />
                  <span>Punctual Airport &amp; Yatra Timing</span>
                </div>
                <p className="text-xs leading-relaxed text-[#383530]">
                  Dedicated coordination for Mumbai Domestic, Mumbai International, and Pune
                  Airport pickups and drops.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#111115] font-semibold text-sm">
                  <Compass className="h-4 w-4 text-[#8B6D38]" aria-hidden="true" />
                  <span>Direct WhatsApp &amp; Phone Desk</span>
                </div>
                <p className="text-xs leading-relaxed text-[#383530]">
                  Speak directly with our team at {BRAND.phoneDisplay} for transparent per-km
                  quotes and package itineraries.
                </p>
              </div>
            </div>

            {!isStandalonePage && (
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#111115] bg-[#111115] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF7F0] transition-colors hover:bg-[#8B6D38] hover:border-[#8B6D38]"
                >
                  <span>Read Our Story</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
