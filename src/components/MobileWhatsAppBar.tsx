"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function MobileWhatsAppBar() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to book a vehicle or tour package.`
  );

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-[#D2B47A]/30 bg-[#09090B]/95 backdrop-blur-md px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={BRAND.phoneHref}
          aria-label={`Call ${BRAND.phoneDisplay}`}
          className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center border border-[#D2B47A]/40 bg-[#121216] px-3.5 text-[#D2B47A] transition-colors hover:border-[#D2B47A]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 bg-[#D2B47A] px-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B] transition-colors active:bg-[#E7CFA0]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
