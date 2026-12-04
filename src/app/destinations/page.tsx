import type { Metadata } from "next";
import { BRAND } from "@/data/travelData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { DestinationsSection } from "@/components/DestinationsSection";
import { AirportTransferSection } from "@/components/AirportTransferSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Pickup & Drop Destinations — Guhagar, Mumbai, Pune, Goa & Shirdi",
  description: `Book intercity and airport pickups with ${BRAND.name} across Guhagar, Chiplun, Ratnagiri, Mumbai, Navi Mumbai, Thane, Kalyan, Pune, Satara, Kolhapur, Pandharpur, Solapur, Goa, Malvan, Alibag & Shirdi.`,
  path: "/destinations",
  keywords: [
    "Guhagar to Mumbai cab",
    "Chiplun to Pune taxi",
    "Ratnagiri to Goa car rental",
    "Mumbai Airport to Guhagar taxi",
  ],
});

export default function DestinationsPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="SWAMI TOURS & TRAVELS · ROUTE NETWORK"
        title="Pickup &amp; Drop"
        italicWord="Destinations"
        description="Select from 13 coastal, city, and airport pickup zones and 21 drop destinations stretching from Guhagar and Mumbai to Goa and Shirdi."
        currentPage="Destinations"
      />
      <DestinationsSection isStandalonePage />
      <AirportTransferSection />
    </>
  );
}
