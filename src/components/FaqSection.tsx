import React from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS, buildFaqJsonLd } from "@/lib/seo";

export function FaqSection() {
  const faqSchema = buildFaqJsonLd();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#0B0B0E] text-[#FAF7F0] py-20 sm:py-24 border-t border-[#D4AB48]/30"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="space-y-3 border-b border-[#D4AB48]/25 pb-8">
          <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#D4AB48]">
            08 · Travel Information
          </p>
          <h2
            id="faq-heading"
            className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#FFFFFF]"
          >
            <span className="block text-4xl sm:text-5xl font-normal">FREQUENTLY</span>
            <span className="block text-2xl sm:text-3xl font-normal text-[#D4AB48] mt-1">
              ASKED QUESTIONS
            </span>
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              name="swami-faq"
              open={idx === 0}
              className="group border border-[#D4AB48]/25 bg-[#141418] open:border-[#D4AB48]/65"
            >
              <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-serif text-lg sm:text-xl text-[#FFFFFF] hover:text-[#F0CE76] transition-colors">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#D4AB48] transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-[#D8D2C5]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
