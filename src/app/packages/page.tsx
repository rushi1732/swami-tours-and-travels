import type { Metadata } from "next";
import { BRAND } from "@/data/travelData";
import { PageHeader } from "@/components/PageHeader";
import { PackagesSection } from "@/components/PackagesSection";

export const metadata: Metadata = {
  title: "Popular Tour Packages from Guhagar, Chiplun & Ratnagiri",
  description: `Book curated Maharashtra & Goa tour packages with ${BRAND.name}: Mahabaleshwar, Goa, Ashtavinayak Yatra, Shirdi & Shani Shingnapur, Lonavala Karla Caves, and Ajanta Ellora.`,
};

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        eyebrow="SWAMI TOURS & TRAVELS · CURATED TOURS"
        title="Popular Tour"
        italicWord="Packages"
        description="Complete multi-day tour itineraries departing from Guhagar, Chiplun, and Ratnagiri with transparent WagonR and Ertiga pricing."
        currentPage="Tour Packages"
      />
      <PackagesSection defaultExpandAll isStandalonePage />
    </>
  );
}
