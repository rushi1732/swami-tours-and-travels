import type { Metadata, Viewport } from "next";
import { Tinos, Cormorant_Garamond, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/travelData";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileWhatsAppBar } from "@/components/MobileWhatsAppBar";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-tinos",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0E",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://swamitoursandtravels.in"),
  title: {
    default: `${BRAND.name} | Premium Car & Tempo Traveller Rentals in Konkan, Maharashtra & Goa`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "SWAMI TOURS & TRAVELS — Your Journey. Our Responsibility. Luxury car & Tempo Traveller rentals from Guhagar, Chiplun, Ratnagiri, Mumbai & Pune across Maharashtra and Goa. Airport transfers and curated tour packages.",
  keywords: [
    "Swami Tours and Travels",
    "Guhagar car rental",
    "Shringartali travel agency",
    "Ratnagiri taxi service",
    "Chiplun Ertiga rental",
    "Tempo Traveller Maharashtra",
    "Mumbai Airport to Guhagar cab",
    "Pune Airport cab Konkan",
    "Ashtavinayak Yatra package",
    "Mahabaleshwar Goa tour Guhagar",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Premium Car & Tempo Traveller Rentals Across Maharashtra, Goa & Beyond. Headquartered in Shringartali, Guhagar, Ratnagiri.",
    images: [
      {
        url: "/images/hero-konkan-suv.jpg",
        width: 1408,
        height: 768,
        alt: "Luxury black SUV driving along the scenic Konkan coastal highway",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | Every Journey Deserves a Better Ride.`,
    description:
      "Premium Ertiga, WagonR & Tempo Traveller rentals across Konkan, Mumbai, Pune, Goa & Maharashtra.",
    images: ["/images/hero-konkan-suv.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TravelAgency"],
    name: BRAND.name,
    slogan: BRAND.tagline,
    description:
      "Trusted car and Tempo Traveller rental service based in Shringartali, Guhagar, Ratnagiri serving Konkan, Mumbai, Pune, Maharashtra, and Goa.",
    telephone: "+91-70838-08483",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shringartali, Guhagar",
      addressLocality: "Guhagar",
      addressRegion: "Ratnagiri, Maharashtra",
      postalCode: "415721",
      addressCountry: "IN",
    },
    areaServed: [
      "Guhagar",
      "Chiplun",
      "Ratnagiri",
      "Mumbai",
      "Navi Mumbai",
      "Thane",
      "Dombivli",
      "Kalyan",
      "Badlapur",
      "Pune",
      "Satara",
      "Kolhapur",
      "Pandharpur",
      "Solapur",
      "Goa",
      "Malvan",
      "Alibag",
      "Shirdi",
    ],
    hasMap: BRAND.mapsDirectionsUrl,
    priceRange: "₹14/km - ₹35/km",
  };

  return (
    <html
      lang="en"
      className={`${tinos.variable} ${cormorant.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-screen bg-[#0B0B0E] text-[#FAF7F0] antialiased selection:bg-[#E2B84B]/30">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <Preloader />
        <SmoothScrollProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <MobileWhatsAppBar />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
