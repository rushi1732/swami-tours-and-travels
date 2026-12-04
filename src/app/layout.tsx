import type { Metadata, Viewport } from "next";
import { Tinos, Cormorant_Garamond, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/travelData";
import { SITE_URL, buildTravelAgencyJsonLd } from "@/lib/seo";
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
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} | Car & Tempo Traveller Rental in Guhagar, Ratnagiri, Mumbai & Pune`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "SWAMI TOURS & TRAVELS — Your Journey. Our Responsibility. Premium Ertiga (₹16/km), WagonR (₹14/km) & Force Tempo Traveller (20+1 & 26+1) rentals in Guhagar, Chiplun, Ratnagiri, Mumbai, Pune & Goa. Mumbai & Pune Airport transfers.",
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    "Swami Tours and Travels",
    "Swami Tours Guhagar",
    "Guhagar car rental",
    "Shringartali travel agency",
    "Ratnagiri car rental",
    "Chiplun cab service",
    "Tempo Traveller on rent Ratnagiri",
    "Ertiga on rent Guhagar",
    "Mumbai Airport to Guhagar cab",
    "Pune Airport to Ratnagiri cab",
    "Ashtavinayak Yatra package",
    "Mahabaleshwar Goa tour Guhagar",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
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
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = buildTravelAgencyJsonLd();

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
