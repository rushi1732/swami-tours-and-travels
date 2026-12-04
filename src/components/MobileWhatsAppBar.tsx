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
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t-2 border-[#D4AB48] bg-[#0B0B0E]/95 backdrop-blur-md px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={BRAND.phoneHref}
          aria-label={`Call ${BRAND.phoneDisplay}`}
          className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center border border-[#D4AB48] bg-[#141418] px-3.5 text-[#F0CE76] transition-colors"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-template-gold flex-1 text-xs min-h-[48px]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
