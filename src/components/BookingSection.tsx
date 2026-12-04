"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import {
  Calendar,
  MapPin,
  Users,
  Car,
  User,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import {
  BRAND,
  DROP_LOCATIONS,
  FLEET_VEHICLES,
  PICKUP_LOCATIONS,
} from "@/data/travelData";
import { buildCustomBookingMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export interface BookingPrefill {
  pickup?: string;
  drop?: string;
  vehicle?: string;
}

interface BookingSectionProps {
  prefill?: BookingPrefill;
}

const VEHICLE_OPTIONS = FLEET_VEHICLES.map((v) => ({
  value: `${v.name} — ${v.edition} (${v.capacity}, ${v.rate})`,
  label: `${v.name} — ${v.edition} (${v.capacity} · ${v.rate})`,
  maxPassengers: v.maxPassengers,
}));

const emptySubscribe = () => () => {};

function getClientTodayDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function BookingSection({ prefill }: BookingSectionProps) {
  const [customerName, setCustomerName] = useState("");
  const [pickupLocation, setPickupLocation] = useState<string>(prefill?.pickup || "");
  const [dropLocation, setDropLocation] = useState<string>(prefill?.drop || "");
  const [travelDate, setTravelDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [vehicle, setVehicle] = useState<string>(
    prefill?.vehicle || VEHICLE_OPTIONS[0].value
  );
  const [passengerCount, setPassengerCount] = useState("4");
  const [prevPrefill, setPrevPrefill] = useState(prefill);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>("");
  const [liveStatus, setLiveStatus] = useState<string>("");
  const [customErrors, setCustomErrors] = useState<Record<string, string>>({});

  const formRef = useRef<HTMLFormElement>(null);

  const todayMin = useSyncExternalStore(emptySubscribe, getClientTodayDate, () => "");

  if (prefill !== prevPrefill) {
    setPrevPrefill(prefill);
    if (prefill?.pickup) setPickupLocation(prefill.pickup);
    if (prefill?.drop) setDropLocation(prefill.drop);
    if (prefill?.vehicle) setVehicle(prefill.vehicle);
  }

  const selectedVehicleObj =
    VEHICLE_OPTIONS.find((v) => v.value === vehicle) || VEHICLE_OPTIONS[0];

  const syncAriaForElement = (el: HTMLInputElement | HTMLSelectElement) => {
    if (!el.matches) return;
    const isNativeInvalid = !el.validity.valid;
    const hasCustomErr = Boolean(customErrors[el.name]);
    const showInvalid = el.matches(":user-invalid") || hasCustomErr;

    el.setAttribute("aria-invalid", showInvalid ? "true" : "false");
    const errorId = el.dataset.error;
    if (errorId) {
      const baseIds = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (showInvalid || isNativeInvalid) {
        if (showInvalid) baseIds.push(errorId);
      }
      if (baseIds.length > 0) {
        el.setAttribute("aria-describedby", baseIds.join(" "));
      } else {
        el.removeAttribute("aria-describedby");
      }
    }
  };

  const validateAndSyncDates = (nextTravel: string, nextReturn: string) => {
    const errors = { ...customErrors };
    if (nextReturn && nextTravel && nextReturn < nextTravel) {
      errors.returnDate = "Return date must be on or after the travel date.";
    } else {
      delete errors.returnDate;
    }
    setCustomErrors(errors);

    const returnInput = formRef.current?.elements.namedItem(
      "returnDate"
    ) as HTMLInputElement | null;
    if (returnInput) {
      if (nextReturn && nextTravel && nextReturn < nextTravel) {
        returnInput.setCustomValidity("Return date must be on or after the travel date.");
      } else {
        returnInput.setCustomValidity("");
      }
    }
  };

  const validatePassengerCapacity = (countStr: string, maxCap: number) => {
    const count = Number(countStr);
    const paxInput = formRef.current?.elements.namedItem(
      "passengerCount"
    ) as HTMLInputElement | null;

    const errors = { ...customErrors };
    if (!countStr || Number.isNaN(count) || count < 1) {
      const msg = "Enter at least 1 passenger.";
      errors.passengerCount = msg;
      paxInput?.setCustomValidity(msg);
    } else if (count > maxCap) {
      const msg = `Selected vehicle seats up to ${maxCap} passengers (plus driver).`;
      errors.passengerCount = msg;
      paxInput?.setCustomValidity(msg);
    } else {
      delete errors.passengerCount;
      paxInput?.setCustomValidity("");
    }
    setCustomErrors(errors);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    validateAndSyncDates(travelDate, returnDate);
    validatePassengerCapacity(passengerCount, selectedVehicleObj.maxPassengers);

    if (!form.checkValidity()) {
      const controls = Array.from(form.elements) as (
        | HTMLInputElement
        | HTMLSelectElement
      )[];
      let firstInvalid: HTMLInputElement | HTMLSelectElement | null = null;
      for (const ctrl of controls) {
        if (!ctrl.willValidate) continue;
        if (!ctrl.validity.valid) {
          ctrl.classList.add("user-invalid-fallback");
          ctrl.setAttribute("aria-invalid", "true");
          if (ctrl.dataset.error) {
            const existing = (ctrl.getAttribute("aria-describedby") || "")
              .split(/\s+/)
              .filter(Boolean);
            if (!existing.includes(ctrl.dataset.error)) {
              existing.push(ctrl.dataset.error);
              ctrl.setAttribute("aria-describedby", existing.join(" "));
            }
          }
          if (!firstInvalid) firstInvalid = ctrl;
        }
      }
      firstInvalid?.focus();
      setLiveStatus("Please review highlighted booking fields before sending to WhatsApp.");
      return;
    }

    const message = buildCustomBookingMessage({
      customerName: customerName.trim(),
      pickupLocation,
      dropLocation,
      travelDate,
      returnDate,
      vehicle,
      passengerCount,
    });

    const url = buildWhatsAppUrl(message);
    setSubmittedMessage(message);
    setSubmittedUrl(url);
    setLiveStatus("Booking details ready. Opening WhatsApp concierge.");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="relative bg-[#141418] text-[#FAF7F0] py-20 sm:py-24 border-t border-[#D4AB48]/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Dispatch Pass Preview */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#D4AB48]">
              05 · WhatsApp Booking Concierge
            </p>
            <h2
              id="booking-heading"
              className="font-serif uppercase tracking-[-0.03em] leading-[0.88] text-[#FFFFFF]"
            >
              <span className="block text-4xl sm:text-5xl font-normal">BOOK YOUR</span>
              <span className="block text-2xl sm:text-3xl font-normal text-[#D4AB48] mt-1">
                JOURNEY
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#D8D2C5]">
              Enter your route, travel dates, vehicle, and passenger count. On submission,
              all selected trip details are sent directly to{" "}
              <span className="font-semibold text-[#FFFFFF]">{BRAND.name}</span> on
              WhatsApp (<span className="font-mono text-[#F0CE76]">{BRAND.phoneDisplay}</span>).
            </p>

            <div className="gold-top-notch bg-[#0B0B0E] p-6 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4AB48]">
                  Live Dispatch Preview
                </span>
                <span className="font-mono text-[11px] text-[#9D9689]">
                  {BRAND.phoneDisplay}
                </span>
              </div>
              <div className="space-y-1.5 font-mono text-xs text-[#D8D2C5]">
                <p>
                  <span className="text-[#9D9689]">Name:</span> {customerName || "—"}
                </p>
                <p>
                  <span className="text-[#9D9689]">Route:</span>{" "}
                  {pickupLocation || "Select pickup"} → {dropLocation || "Select drop"}
                </p>
                <p>
                  <span className="text-[#9D9689]">Dates:</span>{" "}
                  {travelDate || "Select date"}{" "}
                  {returnDate ? `to ${returnDate}` : "(One-way / optional return)"}
                </p>
                <p>
                  <span className="text-[#9D9689]">Vehicle:</span> {vehicle}
                </p>
                <p>
                  <span className="text-[#9D9689]">Passengers:</span> {passengerCount || "—"}
                </p>
              </div>
            </div>

            <div className="border-l-4 border-[#D4AB48] bg-[#0B0B0E]/80 p-4 text-xs leading-relaxed text-[#D8D2C5]">
              No fake online payments or simulated confirmations — every booking is personally
              coordinated directly via WhatsApp or phone call.
            </div>
          </div>

          {/* Right Form matching Template Sharp Geometry */}
          <div className="lg:col-span-7 gold-top-notch bg-[#0B0B0E] p-6 sm:p-10 shadow-[0_20px_55px_rgba(0,0,0,0.45)]">
            <div aria-live="polite" className="visually-hidden">
              {liveStatus}
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="booking-heading"
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="luxury-field sm:col-span-2 flex flex-col">
                  <label
                    htmlFor="booking-name"
                    className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F0CE76]"
                  >
                    <User className="h-3.5 w-3.5 text-[#D4AB48]" aria-hidden="true" />
                    <span>
                      Customer Name <span aria-hidden="true">*</span>
                    </span>
                  </label>
                  <input
                    id="booking-name"
                    name="customerName"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={customerName}
                    data-error="booking-name-error"
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      e.currentTarget.classList.remove("user-invalid-fallback");
                      syncAriaForElement(e.currentTarget);
                    }}
                    onBlur={(e) => syncAriaForElement(e.currentTarget)}
                    className="min-h-[48px] w-full border border-[#D4AB48]/35 bg-[#141418] px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#787268] transition-colors"
                  />
                  <p id="booking-name-error" className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please enter your full name (minimum 2 characters).</span>
                  </p>
                </div>

                <div className="luxury-field flex flex-col">
                  <label
                    htmlFor="booking-pickup"
                    className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F0CE76]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D4AB48]" aria-hidden="true" />
                    <span>
                      Pickup Location <span aria-hidden="true">*</span>
                    </span>
                  </label>
                  <select
                    id="booking-pickup"
                    name="pickupLocation"
                    required
                    value={pickupLocation}
                    data-error="booking-pickup-error"
                    onChange={(e) => {
                      setPickupLocation(e.target.value);
                      e.currentTarget.classList.remove("user-invalid-fallback");
                      syncAriaForElement(e.currentTarget);
                    }}
                    onBlur={(e) => syncAriaForElement(e.currentTarget)}
                    className="min-h-[48px] w-full border border-[#D4AB48]/35 bg-[#141418] px-4 py-3 text-base text-[#FFFFFF] transition-colors"
                  >
                    <option value="" disabled>
                      Select pickup location...
                    </option>
                    {PICKUP_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <p id="booking-pickup-error" className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please select a pickup location.</span>
                  </p>
                </div>

                <div className="luxury-field flex flex-col">
                  <label
                    htmlFor="booking-drop"
                    className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F0CE76]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D4AB48]" aria-hidden="true" />
                    <span>
                      Drop Location <span aria-hidden="true">*</span>
                    </span>
                  </label>
                  <select
                    id="booking-drop"
                    name="dropLocation"
                    required
                    value={dropLocation}
                    data-error="booking-drop-error"
                    onChange={(e) => {
                      setDropLocation(e.target.value);
                      e.currentTarget.classList.remove("user-invalid-fallback");
                      syncAriaForElement(e.currentTarget);
                    }}
                    onBlur={(e) => syncAriaForElement(e.currentTarget)}
                    className="min-h-[48px] w-full border border-[#D4AB48]/35 bg-[#141418] px-4 py-3 text-base text-[#FFFFFF] transition-colors"
                  >
                    <option value="" disabled>
                      Select drop location...
                    </option>
                    {DROP_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <p id="booking-drop-error" className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please select a drop destination.</span>
                  </p>
                </div>

                <div className="luxury-field flex flex-col">
                  <label
                    htmlFor="booking-travel-date"
                    className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F0CE76]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#D4AB48]" aria-hidden="true" />
                    <span>
                      Travel Date <span aria-hidden="true">*</span>
                    </span>
                  </label>
                  <input
                    id="booking-travel-date"
                    name="travelDate"
                    type="date"
                    required
                    min={todayMin || undefined}
                    value={travelDate}
                    data-error="booking-travel-date-error"
                    onChange={(e) => {
                      const val = e.target.value;
                      setTravelDate(val);
                      e.currentTarget.classList.remove("user-invalid-fallback");
                      validateAndSyncDates(val, returnDate);
                      syncAriaForElement(e.currentTarget);
                    }}
                    onBlur={(e) => syncAriaForElement(e.currentTarget)}
                    className="min-h-[48px] w-full border border-[#D4AB48]/35 bg-[#141418] px-4 py-3 text-base text-[#FFFFFF] [color-scheme:dark] transition-colors"
                  />
                  <p id="booking-travel-date-error" className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please choose a valid travel date.</span>
                  </p>
                </div>

                <div className="luxury-field flex flex-col">
                  <label
                    htmlFor="booking-return-date"
                    className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F0CE76]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#D4AB48]" aria-hidden="true" />
                    <span>Return Date</span>
                  </label>
                  <input
                    id="booking-return-date"
                    name="returnDate"
                    type="date"
                    min={travelDate || todayMin || undefined}
                    value={returnDate}
                    data-error="booking-return-date-error"
                    onChange={(e) => {
                      const val = e.target.value;
                      setReturnDate(val);
                      e.currentTarget.classList.remove("user-invalid-fallback");
                      validateAndSyncDates(travelDate, val);
                      syncAriaForElement(e.currentTarget);
                    }}
                    onBlur={(e) => syncAriaForElement(e.currentTarget)}
                    className="min-h-[48px] w-full border border-[#D4AB48]/35 bg-[#141418] px-4 py-3 text-base text-[#FFFFFF] [color-scheme:dark] transition-colors"
                  />
                  <span className="mt-1.5 text-[11px] text-[#9D9689]">
                    Optional for one-way airport or city transfers.
                  </span>
                  <p id="booking-return-date-error" className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {customErrors.returnDate ||
                        "Return date cannot precede the travel date."}
                    </span>
                  </p>
                </div>

                <div className="luxury-field flex flex-col">
                  <label
                    htmlFor="booking-vehicle"
                    className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F0CE76]"
                  >
                    <Car className="h-3.5 w-3.5 text-[#D4AB48]" aria-hidden="true" />
                    <span>
                      Vehicle Selection <span aria-hidden="true">*</span>
                    </span>
                  </label>
                  <select
                    id="booking-vehicle"
                    name="vehicle"
                    required
                    value={vehicle}
                    data-error="booking-vehicle-error"
                    onChange={(e) => {
                      const nextVeh = e.target.value;
                      setVehicle(nextVeh);
                      const found =
                        VEHICLE_OPTIONS.find((v) => v.value === nextVeh) ||
                        VEHICLE_OPTIONS[0];
                      validatePassengerCapacity(passengerCount, found.maxPassengers);
                      syncAriaForElement(e.currentTarget);
                    }}
                    onBlur={(e) => syncAriaForElement(e.currentTarget)}
                    className="min-h-[48px] w-full border border-[#D4AB48]/35 bg-[#141418] px-4 py-3 text-base text-[#FFFFFF] transition-colors"
                  >
                    {VEHICLE_OPTIONS.map((v) => (
                      <option key={v.value} value={v.value}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                  <p id="booking-vehicle-error" className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please select a vehicle.</span>
                  </p>
                </div>

                <div className="luxury-field flex flex-col">
                  <label
                    htmlFor="booking-passengers"
                    className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F0CE76]"
                  >
                    <Users className="h-3.5 w-3.5 text-[#D4AB48]" aria-hidden="true" />
                    <span>
                      Passenger Count <span aria-hidden="true">*</span>
                    </span>
                  </label>
                  <input
                    id="booking-passengers"
                    name="passengerCount"
                    type="number"
                    required
                    min={1}
                    max={selectedVehicleObj.maxPassengers}
                    inputMode="numeric"
                    value={passengerCount}
                    aria-describedby="booking-pax-hint"
                    data-error="booking-pax-error"
                    onChange={(e) => {
                      const val = e.target.value;
                      setPassengerCount(val);
                      e.currentTarget.classList.remove("user-invalid-fallback");
                      validatePassengerCapacity(val, selectedVehicleObj.maxPassengers);
                      syncAriaForElement(e.currentTarget);
                    }}
                    onBlur={(e) => {
                      validatePassengerCapacity(
                        e.currentTarget.value,
                        selectedVehicleObj.maxPassengers
                      );
                      syncAriaForElement(e.currentTarget);
                    }}
                    className="min-h-[48px] w-full border border-[#D4AB48]/35 bg-[#141418] px-4 py-3 text-base text-[#FFFFFF] transition-colors"
                  />
                  <span id="booking-pax-hint" className="mt-1.5 text-[11px] text-[#9D9689]">
                    Capacity: up to {selectedVehicleObj.maxPassengers} passengers (+ driver).
                  </span>
                  <p id="booking-pax-error" className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {customErrors.passengerCount ||
                        `Enter between 1 and ${selectedVehicleObj.maxPassengers} passengers.`}
                    </span>
                  </p>
                </div>
              </div>

              <button type="submit" className="btn-template-gold w-full py-4 text-sm">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Booking Enquiry via WhatsApp</span>
              </button>
            </form>

            {submittedUrl && (
              <div
                role="status"
                className="mt-6 border border-[#D4AB48]/45 bg-[#141418] p-5 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AB48]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#FFFFFF]">
                      WhatsApp Message Ready for Dispatch
                    </p>
                    <p className="text-xs text-[#9D9689]">
                      Use the direct link below if WhatsApp did not open automatically.
                    </p>
                  </div>
                </div>

                <pre className="overflow-x-auto whitespace-pre-wrap border border-white/10 bg-[#0B0B0E] p-3.5 font-mono text-xs text-[#D8D2C5]">
                  {submittedMessage}
                </pre>

                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-template-ivory text-xs px-4 py-2.5"
                >
                  <span>Open WhatsApp Chat Now</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
