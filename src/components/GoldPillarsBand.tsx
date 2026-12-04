import React from "react";
import Link from "next/link";

const GOLD_PILLARS = [
  {
    topTitle: "OUR",
    subTitle: "FLEET",
    copy: "Travel comfortably in our Pearl Midnight Black Maruti Suzuki Ertiga (6+1, ₹16/km), Superior White WagonR (4+1, ₹14/km), and Executive 20+1 & High-Deck 26+1 Force Tempo Travellers.",
    href: "#fleet",
    cta: "More",
    ariaLabel: "Explore Our Fleet",
  },
  {
    topTitle: "AIRPORT",
    subTitle: "TRANSFERS",
    copy: "Punctual pickups and departures serving Mumbai International Airport, Mumbai Domestic Airport, and Pune Airport — tailored for Konkan, MMR, and Western Maharashtra journeys.",
    href: "#airport-transfers",
    cta: "More",
    ariaLabel: "Explore Airport Transfers",
  },
  {
    topTitle: "POPULAR",
    subTitle: "ATTRACTIONS",
    copy: "Curated coastal and heritage tours from Guhagar, Chiplun, and Ratnagiri to Mahabaleshwar, Goa, complete Ashtavinayak Yatra, Shirdi, Lonavala, and Ajanta & Ellora.",
    href: "#packages",
    cta: "More",
    ariaLabel: "Explore Tour Packages",
  },
];

export function GoldPillarsBand() {
  return (
    <section
      aria-label="Core travel services"
      className="bg-[#D9B14A] text-[#0B0B0E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {GOLD_PILLARS.map((item) => (
            <article key={item.topTitle} className="flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h2 className="font-serif uppercase tracking-[-0.03em] leading-[0.88]">
                  <span className="block text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#FFFFFF]">
                    {item.topTitle}
                  </span>
                  <span className="block text-xl sm:text-2xl lg:text-[1.65rem] font-normal text-[#FFFFFF]/95 mt-1 tracking-tight">
                    {item.subTitle}
                  </span>
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#FFFFFF]/95 font-normal">
                  {item.copy}
                </p>
              </div>

              <div>
                <Link
                  href={item.href}
                  aria-label={item.ariaLabel}
                  className="btn-template-ivory px-6 py-3 text-sm"
                >
                  {item.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
