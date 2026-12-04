import type { Metadata } from "next";
import { BRAND } from "@/data/travelData";
import { PageHeader } from "@/components/PageHeader";
import { FleetSection } from "@/components/FleetSection";
import { AirportTransferSection } from "@/components/AirportTransferSection";

export const metadata: Metadata = {
  title: "Our Fleet — Ertiga, WagonR & Tempo Travellers",
  description: `Explore ${BRAND.name}'s fleet: Maruti Suzuki Ertiga Pearl Midnight Black (₹16/km), Maruti Suzuki WagonR Superior White (₹14/km), and 20+1 & 26+1 Force Tempo Travellers.`,
};

export default function FleetPage() {
  return (
    <>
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
