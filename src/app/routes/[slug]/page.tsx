import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import { BRAND, FLEET_VEHICLES } from "@/data/travelData";
import { getSeoRouteBySlug, SEO_ROUTES } from "@/data/routePages";
import { buildBreadcrumbJsonLd, buildPageMetadata, SITE_URL } from "@/lib/seo";
import { buildCustomBookingMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { PageHeader } from "@/components/PageHeader";
import { BookingSection } from "@/components/BookingSection";

interface RoutePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SEO_ROUTES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: RoutePageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = getSeoRouteBySlug(slug);
  if (!route) return {};

  return buildPageMetadata({
    title: route.title,
    description: route.metaDescription,
    path: `/routes/${route.slug}`,
    keywords: [
      `${route.pickup} to ${route.drop} cab`,
      `${route.pickup} to ${route.drop} taxi`,
      `${route.pickup} to ${route.drop} Ertiga`,
      `${route.pickup} to ${route.drop} Tempo Traveller`,
      BRAND.name,
    ],
  });
}

export default async function RouteDetailPage({ params }: RoutePageProps) {
  const { slug } = await params;
  const route = getSeoRouteBySlug(slug);
  if (!route) {
    notFound();
  }

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Routes", path: "/routes" },
    { name: `${route.pickup} to ${route.drop}`, path: `/routes/${route.slug}` },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: route.title,
    description: route.metaDescription,
    provider: {
      "@type": "TravelAgency",
      name: BRAND.name,
      telephone: "+91-70838-08483",
      url: SITE_URL,
    },
    areaServed: [route.pickup, route.drop],
  };

  const quickWhatsApp = buildWhatsAppUrl(
    buildCustomBookingMessage({
      customerName: "Website Enquiry",
      pickupLocation: route.pickup,
      dropLocation: route.drop,
      travelDate: "To Be Decided",
      returnDate: "",
      vehicle: "Maruti Suzuki Ertiga — Pearl Midnight Black Edition (6+1 Seater, ₹16/km)",
      passengerCount: "4",
    })
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <PageHeader
        eyebrow={`${BRAND.name} · CORRIDOR GUIDE`}
        title={`${route.pickup} to`}
        italicWord={route.drop}
        description={route.routeSummary}
        currentPage={`${route.pickup} → ${route.drop}`}
      />

      <section className="bg-[#FFFFFF] text-[#5E5136] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#ECE4D3] pb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C59B38]">
                Available Fleet for {route.pickup} → {route.drop}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2A2620]">
                Choose Your Vehicle &amp; Rate
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-template-gold text-xs px-5 py-3"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Quick Quote</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="btn-template-ivory border border-[#D4AB48]/40 text-xs px-5 py-3"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FLEET_VEHICLES.map((vehicle) => (
              <article
                key={vehicle.id}
                className="gold-top-notch flex flex-col justify-between bg-[#0B0B0E] text-[#FAF7F0] p-5"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#141418]">
                    <Image
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4AB48]">
                    {vehicle.capacity} · {vehicle.rate}
                  </p>
                  <h3 className="mt-1 font-serif text-xl text-[#FFFFFF]">
                    {vehicle.name}
                  </h3>
                  <p className="text-xs italic text-[#F0CE76]">{vehicle.edition}</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#D8D2C5]">
                    {vehicle.specs.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AB48]"
                          aria-hidden="true"
                        />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <Link
                    href={`/book?pickup=${encodeURIComponent(
                      route.pickup
                    )}&drop=${encodeURIComponent(route.drop)}&vehicle=${encodeURIComponent(
                      `${vehicle.name} — ${vehicle.edition} (${vehicle.capacity}, ${vehicle.rate})`
                    )}`}
                    className="btn-template-gold w-full text-xs py-2.5"
                  >
                    <span>Book {vehicle.name.split(" ").pop()}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingSection prefill={{ pickup: route.pickup, drop: route.drop }} />
    </>
  );
}
