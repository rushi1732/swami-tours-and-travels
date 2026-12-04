import type { MetadataRoute } from "next";
import { BRAND } from "@/data/travelData";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND.name} — ${BRAND.tagline}`,
    short_name: "Swami Tours",
    description:
      "Car & Tempo Traveller rentals from Shringartali, Guhagar, Ratnagiri across Konkan, Mumbai, Pune, Goa & Maharashtra.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0B0E",
    theme_color: "#D9B14A",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
