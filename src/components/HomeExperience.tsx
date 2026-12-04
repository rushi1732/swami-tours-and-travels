"use client";

import React, { useState } from "react";
import { HeroSection } from "./HeroSection";
import { GoldPillarsBand } from "./GoldPillarsBand";
import { PhoneShowcaseBand } from "./PhoneShowcaseBand";
import { EditorialOverviewBand } from "./EditorialOverviewBand";
import { FleetSection } from "./FleetSection";
import { AirportTransferSection } from "./AirportTransferSection";
import { DestinationsSection } from "./DestinationsSection";
import { PackagesSection } from "./PackagesSection";
import { BookingPrefill, BookingSection } from "./BookingSection";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { FaqSection } from "./FaqSection";

export function HomeExperience() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  const updatePrefill = (patch: BookingPrefill) => {
    setBookingPrefill((prev) => ({ ...prev, ...patch }));
  };

  return (
    <>
      <HeroSection />
      <GoldPillarsBand />
      <PhoneShowcaseBand />
      <EditorialOverviewBand />
      <FleetSection
        onSelectVehicleForBooking={(vehicle) => updatePrefill({ vehicle })}
      />
      <AirportTransferSection
        onSelectAirportRoute={(route) => updatePrefill(route)}
      />
      <DestinationsSection
        onSelectRouteForBooking={(route) => updatePrefill(route)}
      />
      <PackagesSection />
      <BookingSection prefill={bookingPrefill} />
      <AboutSection />
      <ContactSection />
      <FaqSection />
    </>
  );
}
