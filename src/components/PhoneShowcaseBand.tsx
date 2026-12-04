import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function PhoneShowcaseBand() {
  const waUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to book a ride immediately.`
  );

  return (
    <section
      aria-label="Direct telephone and WhatsApp dispatch"
      className="relative bg-[#FFFFFF] text-[#151412] pt-14 sm:pt-20 pb-0 border-b border-[#D4AB48]/45"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 text-center pb-12 sm:pb-16">
        <a
          href={BRAND.phoneHref}
          className="inline-block font-serif text-4xl sm:text-7xl lg:text-[6.75rem] font-normal tracking-[-0.03em] leading-none text-[#D9B14A] hover:text-[#9D7A24] transition-colors"
        >
          {BRAND.phoneDisplay}
        </a>

        <div className="mt-3 sm:mt-4">
          <Link
            href="#booking"
            className="inline-block font-serif text-2xl sm:text-4xl lg:text-[3.25rem] font-normal tracking-[-0.02em] text-[#5E5136] hover:text-[#D4AB48] transition-colors"
          >
            Book your ride now!
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-5 text-sm font-serif text-[#5E5136]">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#D4AB48] underline-offset-4 hover:text-[#D4AB48] transition-colors"
          >
            message on whatsapp
          </a>
          <span aria-hidden="true" className="text-[#D4AB48]">
            ·
          </span>
          <a
            href="#booking"
            className="underline decoration-[#D4AB48] underline-offset-4 hover:text-[#D4AB48] transition-colors"
          >
            configure trip online
          </a>
        </div>
      </div>

      {/* Centered Signature Checkered Bar matching Template .slogans strong em */}
      <div className="mx-auto max-w-3xl px-4">
        <div className="chess-strip-ivory" aria-hidden="true" />
      </div>
    </section>
  );
}
