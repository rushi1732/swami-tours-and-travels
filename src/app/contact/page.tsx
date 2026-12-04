import type { Metadata } from "next";
import { BRAND } from "@/data/travelData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { BookingSection } from "@/components/BookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Shringartali, Guhagar (+91 70838 08483)",
  description: `Contact ${BRAND.name} at Shringartali, Guhagar, Ratnagiri, Maharashtra - 415721. Call or WhatsApp ${BRAND.phoneDisplay} for immediate cab & Tempo Traveller dispatch.`,
  path: "/contact",
  keywords: [
    "Swami Tours phone number",
    "Guhagar taxi contact",
    "Shringartali car rental phone",
  ],
});

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="CONTACT & HEAD OFFICE"
        title="Speak With Our"
        italicWord="Dispatch Desk"
        description="Direct phone call, WhatsApp concierge, and Google Maps directions to our head office in Shringartali, Guhagar, Ratnagiri."
        currentPage="Contact"
      />
      <ContactSection />
      <BookingSection />
    </>
  );
}
