import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BRAND } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { AboutSection } from "@/components/AboutSection";
import { AirportTransferSection } from "@/components/AirportTransferSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Shringartali, Guhagar, Ratnagiri",
  description: `Learn about ${BRAND.name}, a trusted local travel service based in Shringartali, Guhagar, Ratnagiri serving Konkan, Maharashtra, and Goa.`,
  path: "/about",
  keywords: ["Swami Tours Shringartali", "Guhagar travel agency", "Ratnagiri tours"],
});

export default function AboutPage() {
  const waUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to connect regarding an upcoming journey.`
  );
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow={`ABOUT ${BRAND.name}`}
        title="Your Journey."
        italicWord="Our Responsibility."
        description="A trusted local travel partner headquartered in Shringartali, Guhagar, Ratnagiri — serving Konkan, Maharashtra, Goa, and airport corridors with personal care."
        currentPage="About Us"
      />
      <AboutSection isStandalonePage />
      <AirportTransferSection />

      <section className="bg-[#0B0B0E] py-16 sm:py-20 border-t border-[#D4AB48]/25">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AB48]">
            Plan Your Departure
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFFFF]">
            Ready to Travel With Confidence?
          </h2>
          <p className="text-sm sm:text-base text-[#D8D2C5] max-w-2xl mx-auto">
            Reach out directly via our interactive booking form or message us on WhatsApp at{" "}
            <span className="font-mono text-[#F0CE76]">{BRAND.phoneDisplay}</span>.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link href="/book" className="btn-template-gold text-xs px-7 py-3">
              <span>Configure a Booking</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-template-ivory text-xs px-7 py-3"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
