import { BRAND } from "@/data/travelData";

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildVehicleBookingMessage(params: {
  vehicleName: string;
  edition: string;
  capacity: string;
  rate: string;
}): string {
  return [
    `Hello ${BRAND.name},`,
    `I would like to book the following vehicle:`,
    `• Vehicle: ${params.vehicleName} (${params.edition})`,
    `• Capacity: ${params.capacity}`,
    `• Starting Rate: ${params.rate}`,
    `Please share availability and trip details.`,
  ].join("\n");
}

export function buildPackageBookingMessage(params: {
  packageName: string;
  duration: string;
  pickup: string;
  vehicleLabel: string;
  price: string;
}): string {
  return [
    `Hello ${BRAND.name},`,
    `I would like to enquire about a Tour Package:`,
    `• Package: ${params.packageName}`,
    `• Duration: ${params.duration}`,
    `• Pickup: ${params.pickup}`,
    `• Preferred Vehicle: ${params.vehicleLabel}`,
    `• Package Price: ${params.price}`,
    `Please assist with booking and travel dates.`,
  ].join("\n");
}

export function buildAirportBookingMessage(airportName: string, direction: "Pickup" | "Drop"): string {
  return [
    `Hello ${BRAND.name},`,
    `I need an Airport Transfer:`,
    `• Airport: ${airportName}`,
    `• Service: Airport ${direction}`,
    `Please let me know vehicle availability and tariff.`,
  ].join("\n");
}

export function buildCustomBookingMessage(params: {
  customerName: string;
  pickupLocation: string;
  dropLocation: string;
  travelDate: string;
  returnDate: string;
  vehicle: string;
  passengerCount: string;
}): string {
  return [
    `Hello ${BRAND.name},`,
    `New Ride Booking Request:`,
    `• Customer Name: ${params.customerName}`,
    `• Pickup Location: ${params.pickupLocation}`,
    `• Drop Location: ${params.dropLocation}`,
    `• Travel Date: ${params.travelDate}`,
    `• Return Date: ${params.returnDate || "One-Way / Not Specified"}`,
    `• Vehicle Selected: ${params.vehicle}`,
    `• Passenger Count: ${params.passengerCount}`,
    `Kindly confirm availability and share the fare details.`,
  ].join("\n");
}
