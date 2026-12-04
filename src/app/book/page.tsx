import type { Metadata } from "next";
import React, { Suspense } from "react";
import { BRAND } from "@/data/travelData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { BookingSection } from "@/components/BookingSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Your Ride via WhatsApp",
  description: `Configure your pickup, drop destination, dates, passenger count, and vehicle with ${BRAND.name} and dispatch directly via WhatsApp (${BRAND.phoneDisplay}).`,
  path: "/book",
  keywords: ["Book cab Guhagar", "WhatsApp taxi Ratnagiri", "Rent Ertiga Tempo Traveller"],
});

interface BookPageProps {
  searchParams: Promise<{
    pickup?: string;
    drop?: string;
    vehicle?: string;
  }>;
}

async function BookingPrefillLoader({ searchParams }: BookPageProps) {
  const resolved = await searchParams;
  return (
    <BookingSection
      prefill={{
        pickup: resolved.pickup,
        drop: resolved.drop,
        vehicle: resolved.vehicle,
      }}
    />
  );
}

export default function BookPage(props: BookPageProps) {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Book Now", path: "/book" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="DIRECT WHATSAPP CONCIERGE"
        title="Book Your"
        italicWord="Ride"
        description="Enter your itinerary below to compose a complete, structured WhatsApp booking enquiry directly to +91 70838 08483."
        currentPage="Book Now"
      />
      <Suspense fallback={<BookingSection />}>
        <BookingPrefillLoader searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}
