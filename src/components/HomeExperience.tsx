"use client";

import React, { useState } from "react";
import { HeroSection } from "./HeroSection";
import { FleetSection } from "./FleetSection";
import { AirportTransferSection } from "./AirportTransferSection";
import { DestinationsSection } from "./DestinationsSection";
import { PackagesSection } from "./PackagesSection";
import { BookingPrefill, BookingSection } from "./BookingSection";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";

export function HomeExperience() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  const updatePrefill = (patch: BookingPrefill) => {
    setBookingPrefill((prev) => ({ ...prev, ...patch }));
  };

  return (
    <>
      <HeroSection />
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
    </>
  );
}
