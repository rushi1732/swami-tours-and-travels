import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BRAND, FLEET_VEHICLES, TOUR_PACKAGES } from "@/data/travelData";

export function EditorialOverviewBand() {
  return (
    <section
      aria-label="Services, heritage, and fleet overview"
      className="bg-[#FFFFFF] text-[#5E5136] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10">
          {/* Column 1: Tour Circuits List (.list0) */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <h2 className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#5E5136]">
                <span className="block text-4xl sm:text-5xl font-normal">TOUR</span>
                <span className="block text-xl sm:text-2xl font-normal mt-1">
                  PACKAGES
                </span>
              </h2>

              <ul className="mt-7 space-y-3.5 border-t border-[#ECE4D3] pt-5">
                {TOUR_PACKAGES.map((pkg) => (
                  <li key={pkg.id}>
                    <Link
                      href={`#${pkg.id}`}
                      className="group flex items-start gap-2.5 text-sm leading-snug text-[#5E5136] hover:text-[#C59B38] transition-colors"
                    >
                      <ChevronRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AB48] transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[#2A2620] group-hover:text-[#C59B38]">
                          {pkg.name}
                        </strong>{" "}
                        <span className="font-mono text-xs text-[#8A7C62]">
                          ({pkg.duration} · from {pkg.wagonrPrice})
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link href="/packages" className="btn-template-gold px-6 py-3 text-sm">
                More
              </Link>
            </div>
          </div>

          {/* Column 2: Welcome / Heritage (.hello-box) */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <h2 className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#5E5136]">
                <span className="block text-4xl sm:text-5xl font-normal">SWAMI</span>
                <span className="block text-xl sm:text-2xl font-normal mt-1">
                  TOURS &amp; TRAVELS
                </span>
              </h2>

              <p className="font-serif text-xl sm:text-2xl leading-snug text-[#D4AB48] pt-2">
                {BRAND.tagline} Trusted local travel rooted in Shringartali, Guhagar.
              </p>

              <p className="text-sm leading-relaxed text-[#5E5136]">
                Headquartered at Shringartali, Guhagar in Ratnagiri district, we connect
                Konkan coastal towns directly with Mumbai, Navi Mumbai, Thane, Kalyan,
                Pune, Goa, and Maharashtra&apos;s revered pilgrimage destinations.
              </p>

              <p className="text-sm leading-relaxed text-[#5E5136]">
                Whether arranging a local airport pickup, a family hill-station retreat in our
                Pearl Midnight Black Ertiga, or a 26-passenger Force Tempo Traveller charter,
                every journey is backed by clear rates and direct phone coordination.
              </p>
            </div>

            <div>
              <Link href="/about" className="btn-template-gold px-6 py-3 text-sm">
                More
              </Link>
            </div>
          </div>

          {/* Column 3: Fleet Quick Preview (.list1 gold hover highlight rows!) */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <h2 className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#5E5136]">
                <span className="block text-4xl sm:text-5xl font-normal">FEATURED</span>
                <span className="block text-xl sm:text-2xl font-normal mt-1">
                  VEHICLES
                </span>
              </h2>

              <ul className="mt-7 divide-y divide-[#F1EAD9] border-t border-[#F1EAD9]">
                {FLEET_VEHICLES.map((v) => (
                  <li key={v.id}>
                    <Link
                      href="#fleet"
                      className="group flex items-center gap-4 p-2.5 transition-colors duration-300 hover:bg-[#D9B14A]"
                    >
                      <div className="relative h-20 w-28 shrink-0 overflow-hidden bg-[#0B0B0E]">
                        <Image
                          src={v.image}
                          alt={v.imageAlt}
                          fill
                          sizes="112px"
                          loading="lazy"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-lg leading-tight text-[#D4AB48] group-hover:text-[#FFFFFF] transition-colors">
                          {v.name}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#5E5136] group-hover:text-[#0B0B0E] transition-colors">
                          {v.edition}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#8A7C62] group-hover:text-[#FAF7F0] transition-colors">
                          {v.capacity} · {v.rate}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link href="/fleet" className="btn-template-gold px-6 py-3 text-sm">
                More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
