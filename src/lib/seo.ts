import type { Metadata } from "next";
import {
  BRAND,
  DROP_LOCATIONS,
  FLEET_VEHICLES,
  TOUR_PACKAGES,
} from "@/data/travelData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://swamitoursandtravels.in"
).replace(/\/$/, "");

export const FAQ_ITEMS = [
  {
    question:
      "How do I book a car or Tempo Traveller with SWAMI TOURS & TRAVELS in Guhagar or Ratnagiri?",
    answer:
      "Use the interactive booking form on our website to select your pickup location, drop destination, travel date, return date, vehicle, and passenger count. Submitting immediately prepares your trip summary for WhatsApp at +91 70838 08483, or you can call us directly at +91 70838 08483.",
  },
  {
    question:
      "Which vehicles and starting outstation rates does SWAMI TOURS & TRAVELS offer?",
    answer:
      "Our fleet includes the Maruti Suzuki WagonR Superior White Edition (4+1 seater, starting ₹14/km), Maruti Suzuki Ertiga Pearl Midnight Black Edition (6+1 seater, starting ₹16/km), Force Tempo Traveller White Executive Edition (20+1 seater, starting ₹26/km), and Force Tempo Traveller White High-Deck Coach (26+1 seater, starting ₹35/km).",
  },
  {
    question:
      "Do you provide Mumbai Airport and Pune Airport pickup and drop taxi services?",
    answer:
      "Yes. We cover Mumbai International Airport, Mumbai Domestic Airport, and Pune Airport with direct transfers to and from Guhagar, Chiplun, Ratnagiri, Mumbai, Navi Mumbai, Thane, Kalyan, Dombivli, Badlapur, Pune, and surrounding destinations.",
  },
  {
    question:
      "Which pickup and drop locations are covered across Konkan, Maharashtra, and Goa?",
    answer:
      "Pickup zones include Guhagar, Chiplun, Ratnagiri, Mumbai, Navi Mumbai, Thane, Dombivli, Kalyan, Badlapur, Mumbai International Airport, Mumbai Domestic Airport, Pune, and Pune Airport. Drop locations include all 13 pickup hubs plus Satara, Kolhapur, Pandharpur, Solapur, Goa, Malvan, Alibag, and Shirdi.",
  },
  {
    question:
      "What popular tour packages depart from Guhagar, Chiplun, and Ratnagiri?",
    answer:
      "We offer 6 curated packages departing from Guhagar / Chiplun / Ratnagiri: Mahabaleshwar, Panchgani & Pratapgad (2N/3D — WagonR ₹8,500, Ertiga ₹9,800), Goa Beach & Heritage Tour (3N/4D — WagonR ₹14,500, Ertiga ₹16,800), Complete Ashtavinayak Yatra (2N/3D — WagonR ₹13,500, Ertiga ₹15,500), Shirdi Sai Baba & Shani Shingnapur (2N/3D — WagonR ₹12,800, Ertiga ₹14,800), Lonavala, Khandala & Karla Caves (1N/2D — WagonR ₹7,500, Ertiga ₹8,800), and Ajanta, Ellora & Grishneshwar (3N/4D — WagonR ₹16,500, Ertiga ₹18,800).",
  },
  {
    question: "Where is the SWAMI TOURS & TRAVELS head office located?",
    answer:
      "Our head office is located at Shringartali, Guhagar, Ratnagiri, Maharashtra - 415721, India. You can reach us by phone or WhatsApp at +91 70838 08483.",
  },
] as const;

export function buildTravelAgencyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TravelAgency"],
    "@id": `${SITE_URL}/#organization`,
    name: BRAND.name,
    alternateName: "Swami Tours & Travels Guhagar",
    slogan: BRAND.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/images/swami-logo.png`,
    image: [
      `${SITE_URL}/images/hero-konkan-suv.jpg`,
      `${SITE_URL}/images/fleet-ertiga-black.jpg`,
      `${SITE_URL}/images/fleet-traveller-26.jpg`,
    ],
    description:
      "Trusted car rental, airport transfer, and Tempo Traveller travel agency based in Shringartali, Guhagar, Ratnagiri serving Konkan, Mumbai, Pune, Goa, and Maharashtra.",
    telephone: "+91-70838-08483",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shringartali, Guhagar",
      addressLocality: "Guhagar",
      addressRegion: "Ratnagiri, Maharashtra",
      postalCode: "415721",
      addressCountry: "IN",
    },
    areaServed: DROP_LOCATIONS.map((name) => ({
      "@type": "Place",
      name: `${name}, India`,
    })),
    hasMap: BRAND.mapsDirectionsUrl,
    priceRange: "₹14/km - ₹35/km",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Fleet Rentals & Tour Packages",
      itemListElement: [
        ...FLEET_VEHICLES.map((v) => ({
          "@type": "Offer",
          name: `${v.name} — ${v.edition} (${v.capacity})`,
          description: `${v.specs.join(", ")}. ${v.rateLabel}: ${v.rate}.`,
          priceCurrency: "INR",
          price: String(v.rateNumeric),
          url: `${SITE_URL}/fleet`,
        })),
        ...TOUR_PACKAGES.map((p) => ({
          "@type": "Offer",
          name: `${p.name} (${p.duration})`,
          description: `Pickup: ${p.pickup}. Destinations: ${p.destinations.join(", ")}. WagonR: ${p.wagonrPrice}, Ertiga: ${p.ertigaPrice}.`,
          priceCurrency: "INR",
          url: `${SITE_URL}/packages#${p.id}`,
        })),
      ],
    },
  };
}

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const canonicalUrl = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: BRAND.name,
      title,
      description,
      images: [
        {
          url: `${SITE_URL}/images/hero-konkan-suv.jpg`,
          width: 1408,
          height: 768,
          alt: `${BRAND.name} — ${BRAND.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/hero-konkan-suv.jpg`],
    },
  };
}
