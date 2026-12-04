# Requirements: SWAMI TOURS & TRAVELS

**Defined:** 2026-12-04
**Core Value:** Customers immediately trust SWAMI TOURS & TRAVELS and dispatch validated ride or package enquiries directly to WhatsApp (`+91 70838 08483`).

## v1 Requirements

### Brand, Design & Navigation
- [x] **BRAND-01**: Luxury obsidian (`#09090B`), charcoal (`#121216`), champagne gold (`#D2B47A`), ivory (`#F5F0E6` / `#FAF7F0`) palette with Cormorant Garamond, Manrope & IBM Plex Mono typography
- [x] **BRAND-02**: Sticky transparent-to-dark header with Home, Our Fleet, Destinations, Tour Packages, About Us, Contact, Book Now button, and native `<dialog>` mobile drawer
- [x] **BRAND-03**: Subtle arrival curtain preloader (`~620ms`) with CSS `prefers-reduced-motion` bypass
- [x] **BRAND-04**: Fixed bottom mobile WhatsApp + quick-call bar (`md:hidden`)

### Hero & Core Showcase
- [x] **HERO-01**: Full-screen Konkan coastal highway luxury black SUV hero with parallax, animated reveals, exact headline/subcopy, and working CTAs

### Fleet & Airport Transfers
- [x] **FLEET-01**: All 4 exact fleet vehicles showcased with verified specs, bespoke local photography, filter tabs, comparison table, and WhatsApp CTAs
- [x] **AIR-01**: Dedicated Mumbai Domestic, Mumbai International & Pune Airport transfer section with pickup/drop booking presets

### Destinations & Tour Packages
- [x] **DEST-01**: Interactive 13-pickup / 21-drop Maharashtra & Goa destination explorer with regional filters and route loader
- [x] **PKG-01**: All 6 tour packages from Guhagar / Chiplun / Ratnagiri with exact WagonR & Ertiga rates, itineraries, and WhatsApp buttons

### Booking, About, Contact & SEO
- [x] **BOOK-01**: Validated interactive booking form opening `https://wa.me/917083808483` with formatted message preview (zero fake payments)
- [x] **INFO-01**: Factual About Us (no fabricated stats/reviews/awards) & Contact section with clickable Phone, WhatsApp, and Google Maps directions (no social accounts)
- [ ] **TECH-01**: Dedicated routes (`/fleet`, `/destinations`, `/packages`, `/about`, `/contact`, `/book`), JSON-LD, Open Graph built & lint/typechecked; live Chrome DevTools QA pending Chrome remote debugging

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| BRAND-01..04, HERO-01 | Phase 1 | Complete |
| FLEET-01, AIR-01, DEST-01, PKG-01, BOOK-01, INFO-01 | Phase 2 | Complete |
| TECH-01 (Routes, SEO, Build, Lint) | Phase 3 | In Progress (Live Chrome QA blocked on Chrome `DevToolsActivePort`) |

**Coverage:**
- v1 requirements: 11 total
- Mapped to phases: 11
- Unmapped: 0 ✓
