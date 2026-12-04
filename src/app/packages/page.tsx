import type { Metadata } from "next";
import { BRAND } from "@/data/travelData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { PackagesSection } from "@/components/PackagesSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Tour Packages from Guhagar, Chiplun & Ratnagiri",
  description: `Book curated tours from Guhagar, Chiplun & Ratnagiri with ${BRAND.name}: Mahabaleshwar (₹8,500), Goa (₹14,500), Ashtavinayak Yatra (₹13,500), Shirdi (₹12,800), Lonavala (₹7,500) & Ajanta Ellora (₹16,500).`,
  path: "/packages",
  keywords: [
    "Guhagar to Mahabaleshwar tour package",
    "Ratnagiri to Goa tour package",
    "Ashtavinayak Yatra from Konkan",
    "Shirdi package from Chiplun Guhagar",
  ],
});

export default function PackagesPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Tour Packages", path: "/packages" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="SWAMI TOURS & TRAVELS · CURATED TOURS"
        title="Popular Tour"
        italicWord="Packages"
        description="Complete multi-day tour itineraries departing from Guhagar, Chiplun, and Ratnagiri with transparent WagonR and Ertiga pricing."
        currentPage="Tour Packages"
      />
      <PackagesSection defaultExpandAll isStandalonePage />
      <FaqSection />
    </>
  );
}
