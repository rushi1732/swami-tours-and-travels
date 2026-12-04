import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { BRAND } from "@/data/travelData";
import { SEO_ROUTES } from "@/data/routePages";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = buildPageMetadata({
  title: "Intercity & Airport Cab Routes — Konkan, Mumbai, Pune & Goa",
  description: `Browse direct cab and Tempo Traveller corridors operated by ${BRAND.name} linking Guhagar, Chiplun, Ratnagiri, Mumbai, Thane, Kalyan, Pune, Airports, Shirdi, and Goa.`,
  path: "/routes",
  keywords: [
    "Guhagar cab routes",
    "Konkan to Mumbai taxi routes",
    "Ratnagiri to Pune cab corridors",
    "Mumbai Airport to Konkan taxi",
  ],
});

export default function RoutesDirectoryPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Routes", path: "/routes" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="SWAMI TOURS & TRAVELS · ROUTE DIRECTORY"
        title="Intercity &amp; Airport"
        italicWord="Corridors"
        description="Explore dedicated route guides across our 13 pickup hubs and 21 drop destinations with instant WhatsApp fare enquiries."
        currentPage="Routes"
      />

      <section className="bg-[#FFFFFF] text-[#5E5136] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SEO_ROUTES.map((route) => (
              <Link
                key={route.slug}
                href={`/routes/${route.slug}`}
                className="group flex items-center justify-between gap-3 border border-[#ECE4D3] bg-[#FAF7F0] p-4 transition-colors hover:border-[#D4AB48] hover:bg-[#FFFFFF]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6D29]">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{route.pickup}</span>
                  </div>
                  <p className="mt-1 font-serif text-lg text-[#2A2620] group-hover:text-[#C59B38] transition-colors truncate">
                    {route.pickup} → {route.drop}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#D4AB48] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
