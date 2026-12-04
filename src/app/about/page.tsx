import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BRAND } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PageHeader } from "@/components/PageHeader";
import { AboutSection } from "@/components/AboutSection";
import { AirportTransferSection } from "@/components/AirportTransferSection";

export const metadata: Metadata = {
  title: "About Us — Shringartali, Guhagar, Ratnagiri",
  description: `Learn about ${BRAND.name}, a trusted local travel and fleet service in Shringartali, Guhagar, Ratnagiri serving Konkan, Maharashtra, and Goa.`,
};

export default function AboutPage() {
  const waUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to connect regarding an upcoming journey.`
  );

  return (
    <>
      <PageHeader
        eyebrow={`ABOUT ${BRAND.name}`}
        title="Your Journey."
        italicWord="Our Responsibility."
        description="A trusted local travel partner headquartered in Shringartali, Guhagar, Ratnagiri — serving Konkan, Maharashtra, Goa, and airport corridors with personal care."
        currentPage="About Us"
      />
      <AboutSection isStandalonePage />
      <AirportTransferSection />

      <section className="bg-[#09090B] py-16 sm:py-20 border-t border-[#D2B47A]/20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D2B47A]">
            Plan Your Departure
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF7F0]">
            Ready to Travel With Confidence?
          </h2>
          <p className="text-sm sm:text-base text-[#D8D2C5] max-w-2xl mx-auto">
            Reach out directly via our interactive booking form or message us on WhatsApp at{" "}
            <span className="font-mono text-[#E7CFA0]">{BRAND.phoneDisplay}</span>.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#D2B47A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#09090B] hover:bg-[#E7CFA0] transition-colors"
            >
              <span>Configure a Booking</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#D2B47A]/40 px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F0] hover:border-[#D2B47A] hover:text-[#E7CFA0] transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#D2B47A]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
