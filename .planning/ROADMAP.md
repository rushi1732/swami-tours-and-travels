# Roadmap: SWAMI TOURS & TRAVELS

## Overview

Build an agency-grade luxury automotive and travel web platform for SWAMI TOURS & TRAVELS across three structured phases: foundation & visual assets, core domain showcase & interactive WhatsApp booking engine, and full multi-page routes, SEO, and live browser QA.

## Phases

### Phase 1: Workspace Foundation, Photography & Motion Shell
**Goal:** Establish Next.js TypeScript + Tailwind v4 project with bespoke luxury tokens, Lenis + GSAP + Motion shell, preloader, header/drawer, mobile WhatsApp bar, and generated local vehicle/destination photography.
**Mode:** mvp
**Requirements:** BRAND-01, BRAND-02, BRAND-03, BRAND-04, HERO-01
**Success Criteria:**
1. Next.js app compiles cleanly with custom luxury tokens, fonts, and zero broken asset references.
2. Sticky transparent-to-dark header, mobile drawer, and fixed bottom mobile WhatsApp CTA work across viewports.
3. Hero renders luxury Konkan SUV scene with exact copy, smooth parallax, and accessible reduced-motion support.

### Phase 2: Fleet, Airport Transfers, Destinations, Packages & Booking Engine
**Goal:** Deliver every accurate business dataset and interactive flow: 4-vehicle fleet, Mumbai/Pune airport transfers, 13-pickup/21-drop interactive explorer, 6 tour packages with itineraries, validated WhatsApp booking form, About Us, and Contact.
**Mode:** mvp
**Requirements:** FLEET-01, AIR-01, DEST-01, PKG-01, BOOK-01, INFO-01
**Success Criteria:**
1. Every vehicle spec, rate, package price, and location matches the brief verbatim with zero fabricated claims.
2. Booking form validates inputs accessibly and opens `https://wa.me/917083808483` with complete structured trip text.
3. Individual vehicle, airport, destination, and package WhatsApp CTAs prefill accurate messages.

### Phase 3: Dedicated Routes, SEO Schema & Live Chrome Verification
**Goal:** Build complete dedicated routes (`/fleet`, `/destinations`, `/packages`, `/about`, `/contact`, `/book`), `LocalBusiness` JSON-LD, Open Graph metadata, and verify live rendering, 60fps motion, LCP, accessibility, and responsive parity (320px–1920px).
**Mode:** mvp
**Requirements:** TECH-01
**Success Criteria:**
1. Every navbar link navigates cleanly to a complete dedicated page with zero 404s or console errors.
2. Zero horizontal overflow across 320px–1920px and full keyboard/reduced-motion compliance verified in Chrome.
