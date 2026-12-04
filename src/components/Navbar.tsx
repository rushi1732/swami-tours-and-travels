"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "motion/react";
import { Menu, Phone, X, MessageCircle, ArrowUpRight, MapPin } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setDrawerOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [pathname]);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setDrawerOpen(false);
    openBtnRef.current?.focus();
  };

  const bookHref = pathname === "/" ? "#booking" : "/book";
  const quickWhatsApp = buildWhatsAppUrl(
    `Hello ${BRAND.name}, I would like to book a vehicle or enquire about tour rates.`
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        {/* Top Heritage Gold Bar (inspired by template up-box) */}
        <div
          className={`transition-all duration-300 ${
            scrolled ? "hidden" : "block"
          } bg-[#D9B14A] text-[#0B0B0E]`}
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-10 text-xs">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 font-serif text-sm sm:text-base font-bold tracking-[0.06em] uppercase text-[#FFFFFF] hover:text-[#0B0B0E] transition-colors"
            >
              <span className="text-[#0B0B0E]/80 font-sans text-[11px] tracking-[0.14em]">
                PHONE:
              </span>
              <span>{BRAND.phoneDisplay}</span>
            </a>

            <div className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.12em]">
              <span className="hidden md:inline-flex items-center gap-1.5 text-[#0B0B0E]/85">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Shringartali, Guhagar, Ratnagiri</span>
              </span>
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#FFFFFF] hover:text-[#0B0B0E] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Dispatch</span>
              </a>
            </div>
          </div>
          {/* Iconic Template Checkered Band */}
          <div className="chess-strip-ivory" aria-hidden="true" />
        </div>

        {/* Main Navigation Bar (Crisp Ivory -> Sleek Dark Obsidian on Scroll) */}
        <div
          className={`transition-all duration-300 ${
            scrolled
              ? "bg-[#0B0B0E]/95 backdrop-blur-md text-[#FAF7F0] border-b border-[#D4AB48]/30 shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
              : "bg-[#FFFFFF] text-[#151412] border-b border-[#D4AB48]/35"
          }`}
        >
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
            {/* Brand Lockup */}
            <Link
              href="/"
              className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#D4AB48]"
            >
              <BrandMark
                size={36}
                className={`transition-transform duration-300 group-hover:scale-105 ${
                  scrolled ? "text-[#D4AB48]" : "text-[#C59B38]"
                }`}
              />
              <div className="flex flex-col">
                <span
                  className={`font-serif text-base sm:text-xl font-bold tracking-[0.06em] uppercase leading-none ${
                    scrolled ? "text-[#FAF7F0]" : "text-[#2A2620]"
                  }`}
                >
                  {BRAND.name}
                </span>
                <span
                  className={`mt-1 font-mono text-[10px] tracking-[0.16em] uppercase ${
                    scrolled ? "text-[#D4AB48]" : "text-[#8A6D29]"
                  }`}
                >
                  {BRAND.tagline}
                </span>
              </div>
            </Link>

            {/* Desktop Menu with Template Vertical Pipe Separators */}
            <LayoutGroup id="primary-desktop-nav">
              <nav aria-label="Primary" className="hidden lg:flex items-center">
                <ul className="flex items-center">
                  {NAV_LINKS.map((item, idx) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);

                    return (
                      <li
                        key={item.href}
                        className={`relative flex items-center ${
                          idx < NAV_LINKS.length - 1
                            ? scrolled
                              ? "border-r border-white/15 pr-4 mr-4"
                              : "border-r border-[#DCD6CA] pr-4 mr-4"
                            : ""
                        }`}
                      >
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          className={`relative py-2 font-serif text-[14px] tracking-[0.08em] uppercase transition-colors ${
                            isActive
                              ? "text-[#C59B38] font-bold"
                              : scrolled
                              ? "text-[#E6E1D6] hover:text-[#E2B84B]"
                              : "text-[#4A443A] hover:text-[#C59B38]"
                          }`}
                        >
                          {item.label}
                          {isActive && (
                            <motion.span
                              layoutId="nav-active-underline"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AB48]"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </LayoutGroup>

            {/* Desktop Book Now CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href={bookHref}
                className="btn-template-gold text-xs px-5 py-2.5 min-h-[44px]"
              >
                <span>Book Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile Book + Hamburger Trigger */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href={bookHref}
                className="inline-flex min-h-[44px] items-center justify-center bg-[#D4AB48] border-b-4 border-[#9D7A24] px-3.5 py-2 font-serif text-xs font-bold tracking-[0.1em] uppercase text-[#0B0B0E]"
              >
                Book Now
              </Link>
              <button
                ref={openBtnRef}
                type="button"
                onClick={openDrawer}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
                className={`inline-flex min-h-[48px] min-w-[48px] items-center justify-center border transition-colors ${
                  scrolled
                    ? "border-[#D4AB48]/40 bg-[#141418] text-[#FAF7F0]"
                    : "border-[#151412]/20 bg-[#FAF7F0] text-[#151412]"
                }`}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Native Top-Layer Mobile Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDrawer();
          }
        }}
        className="nav-drawer"
      >
        <div className="nav-drawer-sheet flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[#D4AB48]/25 pb-5">
              <div className="flex items-center gap-3">
                <BrandMark size={30} className="text-[#D4AB48]" />
                <div>
                  <p className="font-serif text-sm font-bold tracking-[0.1em] uppercase text-[#FAF7F0]">
                    {BRAND.name}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D4AB48]">
                    {BRAND.tagline}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center border border-[#D4AB48]/35 text-[#FAF7F0] hover:border-[#D4AB48]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="mt-6">
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-[48px] items-center justify-between border-b border-white/10 px-2 font-serif text-base uppercase tracking-[0.08em] transition-colors ${
                          isActive
                            ? "text-[#E2B84B] font-bold"
                            : "text-[#D8D2C5] hover:text-[#FAF7F0]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/book"
                    onClick={closeDrawer}
                    className="flex min-h-[48px] items-center justify-between border-b border-white/10 px-2 font-serif text-base font-bold uppercase tracking-[0.08em] text-[#E2B84B]"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-8 space-y-3 border-t border-[#D4AB48]/25 pt-6">
            <a
              href={BRAND.phoneHref}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#D4AB48]/40 px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#FAF7F0]"
            >
              <Phone className="h-4 w-4 text-[#D4AB48]" aria-hidden="true" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-template-gold w-full text-xs"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Booking</span>
            </a>
            <p className="pt-2 text-xs leading-relaxed text-[#9D9689]">
              {BRAND.address}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
