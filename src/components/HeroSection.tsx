"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { BRAND } from "@/data/travelData";
import { MagneticWrapper } from "./MagneticWrapper";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { desktop } = context.conditions!;

          // Subtle upward entrance using transform only (keeps initial opacity readable for LCP)
          gsap.from(".hero-stagger", {
            y: desktop ? 24 : 14,
            duration: 0.85,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          });

          gsap.from(".hero-gold-rule", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.9,
            delay: 0.15,
            ease: "power3.out",
          });

          if (desktop && bgRef.current && containerRef.current) {
            gsap.to(bgRef.current, {
              yPercent: 14,
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            });
          }
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Swami Tours & Travels Introduction"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#09090B] pt-28 pb-10 sm:pt-32 sm:pb-14"
    >
      {/* Full-bleed Parallax Hero Photograph */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -top-8 -bottom-8 will-change-transform"
      >
        <Image
          src="/images/hero-konkan-suv.jpg"
          alt="Luxury black SUV driving along the scenic Konkan coastal highway overlooking lush mountains and the Arabian Sea"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Cinematic Atmospheric Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B]/92 via-[#09090B]/62 to-[#09090B]/28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/65"
      />

      {/* Top Spacer for Visual Balance */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 pt-4 sm:pt-8">
        <div className="hero-stagger inline-flex items-center gap-3 border border-[#D2B47A]/35 bg-[#09090B]/60 px-3.5 py-1.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D2B47A]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#E7CFA0]">
            {BRAND.name} · {BRAND.tagline}
          </span>
        </div>
      </div>

      {/* Main Editorial Lockup */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 my-auto py-10"
      >
        <div className="max-w-3xl">
          <div className="hero-gold-rule mb-6 h-[1px] w-24 bg-[#D2B47A]" aria-hidden="true" />

          <h1 className="hero-stagger font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium tracking-[-0.015em] leading-[1.04] text-[#FAF7F0]">
            Every Journey Deserves{" "}
            <span className="italic text-[#E7CFA0] font-normal">a Better Ride.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-[#D8D2C5] font-light">
            Premium Car &amp; Tempo Traveller Rentals Across Maharashtra, Goa &amp; Beyond.
          </p>

          <div className="hero-stagger mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <MagneticWrapper strength={10}>
              <a
                href="#booking"
                className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-3 bg-[#D2B47A] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#09090B] transition-all duration-300 hover:bg-[#E7CFA0]"
              >
                <span>Book Your Ride</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={8}>
              <Link
                href="#fleet"
                className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-3 border border-[#FAF7F0]/35 bg-[#09090B]/50 backdrop-blur-sm px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF7F0] transition-all duration-300 hover:border-[#D2B47A] hover:text-[#E7CFA0]"
              >
                <span>Explore Our Fleet</span>
              </Link>
            </MagneticWrapper>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="hero-stagger grid grid-cols-1 gap-4 border-t border-[#D2B47A]/25 pt-5 sm:grid-cols-3 sm:items-center text-xs">
          <div className="flex items-center gap-2.5 text-[#D8D2C5]">
            <MapPin className="h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
            <span>Head Office: Shringartali, Guhagar, Ratnagiri</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#D8D2C5]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#D2B47A]" aria-hidden="true" />
            <span>Konkan · Mumbai &amp; Pune Airports · Goa · Pilgrimage Circuits</span>
          </div>
          <div className="hidden sm:flex items-center justify-end gap-3 text-[#D2B47A] font-mono text-[11px] tracking-[0.18em] uppercase">
            <span>Scroll to Explore</span>
            <span className="relative h-6 w-px overflow-hidden bg-[#D2B47A]/25" aria-hidden="true">
              <span className="scroll-cue-line absolute inset-x-0 top-0 h-3 bg-[#D2B47A]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
