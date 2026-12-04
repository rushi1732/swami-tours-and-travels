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
      className="relative bg-[#FFFFFF] text-[#5E5136] py-20 sm:py-24 border-t border-[#D4AB48]/35"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="gold-top-notch bg-[#FAF7F0] p-4 border border-[#ECE4D3]">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0B0E]">
                <Image
                  src="/images/dest-konkan-guhagar.jpg"
                  alt="Golden coastal shoreline of Guhagar in Ratnagiri district, home base of Swami Tours and Travels"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A6D29]">
                Head Office: {BRAND.address}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#C59B38]">
              06 · About Us
            </p>
            <h2
              id="about-heading"
              className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#5E5136]"
            >
              <span className="block text-4xl sm:text-5xl font-normal">ABOUT</span>
              <span className="block text-2xl sm:text-3xl font-normal text-[#D4AB48] mt-1">
                {BRAND.name}
              </span>
            </h2>
            <p className="font-serif text-xl sm:text-2xl leading-snug text-[#D4AB48]">
              {BRAND.tagline}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#5E5136]">
              Based in <strong className="text-[#2A2620]">Shringartali, Guhagar, Ratnagiri</strong>,{" "}
              {BRAND.name} is a trusted local travel partner serving Konkan, Mumbai, Pune,
              Maharashtra, and Goa — delivering reliable cars and Force Tempo Travellers with
              clear pricing and responsive WhatsApp support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[#ECE4D3] pt-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#2A2620] font-semibold text-sm">
                  <MapPin className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
                  <span>Konkan &amp; Ghat Mastery</span>
                </div>
                <p className="text-xs leading-relaxed text-[#5E5136]">
                  Local route experience across Guhagar, Chiplun, Ratnagiri, and Sahyadri
                  mountain highways.
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#2A2620] font-semibold text-sm">
                  <ShieldCheck className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
                  <span>Accurate Vehicle Choices</span>
                </div>
                <p className="text-xs leading-relaxed text-[#5E5136]">
                  Dedicated Maruti Ertiga, WagonR, and 20+1 &amp; 26+1 Force Tempo Travellers.
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#2A2620] font-semibold text-sm">
                  <Clock className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
                  <span>Airport Punctuality</span>
                </div>
                <p className="text-xs leading-relaxed text-[#5E5136]">
                  Dedicated transfers serving Mumbai Domestic, Mumbai International &amp; Pune
                  Airports.
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#2A2620] font-semibold text-sm">
                  <Compass className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
                  <span>Direct Dispatch Desk</span>
                </div>
                <p className="text-xs leading-relaxed text-[#5E5136]">
                  Reach us directly at {BRAND.phoneDisplay} on call or WhatsApp.
                </p>
              </div>
            </div>

            {!isStandalonePage && (
              <div className="pt-2">
                <Link href="/about" className="btn-template-gold px-6 py-3 text-xs">
                  <span>More About Us</span>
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
