import type { Metadata } from "next";
import { BRAND } from "@/data/travelData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { FleetSection } from "@/components/FleetSection";
import { AirportTransferSection } from "@/components/AirportTransferSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Fleet — Ertiga ₹16/km, WagonR ₹14/km & Tempo Travellers",
  description: `Rent Maruti Suzuki Ertiga Pearl Midnight Black (₹16/km), WagonR Superior White (₹14/km), 20+1 Force Tempo Traveller (₹26/km) & 26+1 High-Deck Coach (₹35/km) with ${BRAND.name}.`,
  path: "/fleet",
  keywords: [
    "Maruti Suzuki Ertiga rent Guhagar",
    "WagonR rental Ratnagiri",
    "Force Tempo Traveller 20 seater Maharashtra",
    "Force Tempo Traveller 26 seater Konkan",
  ],
});

export default function FleetPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Fleet", path: "/fleet" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="SWAMI TOURS & TRAVELS · PRIVATE FLEET"
        title="Our"
        italicWord="Fleet"
        description="Four dedicated vehicle classes tailored for Konkan coastal roads, Mumbai & Pune airport transfers, family yatra circuits, and large-group travel."
        currentPage="Our Fleet"
      />
      <FleetSection showComparisonTable isStandalonePage />
      <AirportTransferSection />
    </>
  );
}
