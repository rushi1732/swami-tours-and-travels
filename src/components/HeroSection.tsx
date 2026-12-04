"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
} from "lucide-react";
import { BRAND } from "@/data/travelData";
import { MagneticWrapper } from "./MagneticWrapper";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  headline: string;
  highlight: string;
  subcopy: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "konkan-coastal",
    image: "/images/hero-konkan-suv.jpg",
    alt: "Luxury black SUV driving through the scenic Konkan coastal highway with lush mountains and the Arabian Sea",
    headline: "Every Journey Deserves",
    highlight: "a Better Ride.",
    subcopy:
      "Premium Car & Tempo Traveller Rentals Across Maharashtra, Goa & Beyond.",
  },
  {
    id: "fleet-ertiga",
    image: "/images/fleet-ertiga-black.jpg",
    alt: "Maruti Suzuki Ertiga Pearl Midnight Black Edition parked overlooking Sahyadri mountains",
    headline: "Pearl Midnight Black",
    highlight: "Highway Composure.",
    subcopy:
      "6+1 Ertiga, 4+1 WagonR & 20+1 / 26+1 Executive Force Tempo Travellers starting ₹14/km.",
  },
  {
    id: "airport-vip",
    image: "/images/airport-transfer.jpg",
    alt: "Chauffeur-driven MPV waiting beneath illuminated international airport terminal arrivals canopy",
    headline: "Punctual Terminal",
    highlight: "Airport Transfers.",
    subcopy:
      "Mumbai International, Mumbai Domestic & Pune Airport pickups coordinated around your flight.",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (parallaxRef.current && sectionRef.current) {
          gsap.to(parallaxRef.current, {
            yPercent: 12,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  const currentSlide = HERO_SLIDES[activeIndex];

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      ref={sectionRef}
      aria-label="Featured showcase"
      className="relative flex min-h-[78svh] sm:min-h-[86svh] flex-col justify-end overflow-hidden bg-[#0B0B0E]"
    >
      {/* Full-bleed Slider Media Stage */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 -top-6 -bottom-6 will-change-transform"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}
      </div>

      {/* Atmospheric Dark Scrims preserving high typography legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0B0B0E] via-[#0B0B0E]/42 to-[#0B0B0E]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0B0B0E]/70 via-transparent to-[#0B0B0E]/50"
      />

      {/* Template Signature Square Gold Left & Right Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous showcase slide"
        className="absolute left-0 top-1/2 z-30 -translate-y-1/2 flex h-12 w-10 sm:h-20 sm:w-20 items-center justify-center bg-[#D9B14A] text-[#0B0B0E] transition-colors duration-300 hover:bg-[#1E1C18] hover:text-[#FAF7F0]"
      >
        <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next showcase slide"
        className="absolute right-0 top-1/2 z-30 -translate-y-1/2 flex h-12 w-10 sm:h-20 sm:w-20 items-center justify-center bg-[#D9B14A] text-[#0B0B0E] transition-colors duration-300 hover:bg-[#1E1C18] hover:text-[#FAF7F0]"
      >
        <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </button>

      {/* Top Subtle Brand Badge & Pause Mechanism (WCAG 2.2.2) */}
      <div className="relative z-20 mx-auto mt-6 flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <span className="inline-flex items-center gap-2 border border-[#D4AB48]/45 bg-[#0B0B0E]/75 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#F0CE76] backdrop-blur-sm">
          {BRAND.name} · {BRAND.tagline}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play showcase slides" : "Pause showcase slides"}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-white/25 bg-[#0B0B0E]/70 text-[#FAF7F0] hover:border-[#D4AB48] transition-colors"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom Centered Editorial Headline Lockup matching Template Camera-Caption */}
      <div className="relative z-20 mx-auto mt-auto w-full max-w-6xl px-12 sm:px-24 pb-10 sm:pb-14 pt-20 text-center">
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.85rem] font-normal tracking-[-0.025em] leading-[1.03] text-[#FFFFFF] drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]">
          {currentSlide.headline}{" "}
          <span className="italic text-[#F0CE76]">{currentSlide.highlight}</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-lg font-light leading-relaxed text-[#E6E0D3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {currentSlide.subcopy}
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticWrapper strength={8}>
            <a href="#booking" className="btn-template-gold w-full sm:w-auto px-7 py-3.5">
              <span>Book Your Ride</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticWrapper>

          <MagneticWrapper strength={8}>
            <Link
              href="#fleet"
              className="btn-template-ivory w-full sm:w-auto px-7 py-3.5"
            >
              <span>Explore Our Fleet</span>
            </Link>
          </MagneticWrapper>
        </div>

        {/* Slide Indicators */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show slide ${idx + 1}: ${s.headline}`}
              aria-current={idx === activeIndex ? "true" : undefined}
              className={`h-2 transition-all duration-300 ${
                idx === activeIndex
                  ? "w-8 bg-[#D4AB48]"
                  : "w-2 bg-white/40 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Signature Checkered Bottom Transition Strip (Template .slider > em) */}
      <div className="relative z-20 chess-strip-obsidian" aria-hidden="true" />
    </section>
  );
}
