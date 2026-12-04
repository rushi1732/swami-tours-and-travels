import type { Metadata } from "next";
import { BRAND } from "@/data/travelData";
import { PageHeader } from "@/components/PageHeader";
import { DestinationsSection } from "@/components/DestinationsSection";
import { AirportTransferSection } from "@/components/AirportTransferSection";

export const metadata: Metadata = {
  title: "Pickup & Drop Destinations Across Maharashtra & Goa",
  description: `Book rides with ${BRAND.name} across Guhagar, Chiplun, Ratnagiri, Mumbai, Navi Mumbai, Thane, Kalyan, Pune, Satara, Kolhapur, Pandharpur, Solapur, Goa, Malvan, Alibag & Shirdi.`,
};

export default function DestinationsPage() {
  return (
    <>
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
