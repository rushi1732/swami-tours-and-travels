import type { Metadata } from "next";
import { BRAND } from "@/data/travelData";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { BookingSection } from "@/components/BookingSection";

export const metadata: Metadata = {
  title: "Contact Us — Shringartali, Guhagar, Ratnagiri",
  description: `Contact ${BRAND.name} at Shringartali, Guhagar, Ratnagiri, Maharashtra - 415721. Call or WhatsApp ${BRAND.phoneDisplay} for immediate travel assistance.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT & HEAD OFFICE"
        title="Speak With Our"
        italicWord="Dispatch Desk"
        description="Direct phone call, WhatsApp concierge, and Google Maps directions to our head office in Shringartali, Guhagar, Ratnagiri."
        currentPage="Contact"
      />
      <ContactSection />
      <BookingSection />
    </>
  );
}
