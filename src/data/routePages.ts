import {
  BRAND,
  DROP_LOCATIONS,
  PickupLocation,
  DropLocation,
} from "@/data/travelData";

export interface RouteSeoEntry {
  slug: string;
  pickup: PickupLocation;
  drop: DropLocation;
  title: string;
  headline: string;
  metaDescription: string;
  routeSummary: string;
}

function toSlugPart(loc: string): string {
  return loc
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildRouteEntries(): RouteSeoEntry[] {
  const entries: RouteSeoEntry[] = [];
  const seen = new Set<string>();

  const addRoute = (pickup: PickupLocation, drop: DropLocation) => {
    if (pickup === drop) return;
    const slug = `${toSlugPart(pickup)}-to-${toSlugPart(drop)}-cab`;
    if (seen.has(slug)) return;
    seen.add(slug);

    entries.push({
      slug,
      pickup,
      drop,
      title: `${pickup} to ${drop} Cab & Tempo Traveller Rental`,
      headline: `${pickup} to ${drop} Car & Tempo Traveller Service`,
      metaDescription: `Book ${pickup} to ${drop} cab with ${BRAND.name}. Choose Ertiga (₹16/km), WagonR (₹14/km), or 20+1 & 26+1 Force Tempo Traveller. Instant WhatsApp booking at ${BRAND.phoneDisplay}.`,
      routeSummary: `Direct private cab and Tempo Traveller transfers from ${pickup} to ${drop} with ${BRAND.name}, headquartered in ${BRAND.shortAddress}.`,
    });
  };

  // Konkan core origins (Guhagar, Chiplun, Ratnagiri) -> All non-identical drops
  const konkanOrigins: PickupLocation[] = ["Guhagar", "Chiplun", "Ratnagiri"];
  for (const origin of konkanOrigins) {
    for (const dest of DROP_LOCATIONS) {
      addRoute(origin, dest);
    }
  }

  // Metro & Airport pickups -> Konkan & key Maharashtra drops
  const metroAndAirportPickups: PickupLocation[] = [
    "Mumbai",
    "Navi Mumbai",
    "Thane",
    "Dombivli",
    "Kalyan",
    "Badlapur",
    "Mumbai International Airport",
    "Mumbai Domestic Airport",
    "Pune",
    "Pune Airport",
  ];
  const primaryKonkanAndTourDrops: DropLocation[] = [
    "Guhagar",
    "Chiplun",
    "Ratnagiri",
    "Goa",
    "Malvan",
    "Alibag",
    "Satara",
    "Kolhapur",
    "Pandharpur",
    "Solapur",
    "Shirdi",
  ];

  for (const origin of metroAndAirportPickups) {
    for (const dest of primaryKonkanAndTourDrops) {
      addRoute(origin, dest);
    }
  }

  return entries;
}

export const SEO_ROUTES: RouteSeoEntry[] = buildRouteEntries();

export function getSeoRouteBySlug(slug: string): RouteSeoEntry | undefined {
  return SEO_ROUTES.find((r) => r.slug === slug);
}
