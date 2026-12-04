"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "motion/react";
import { Menu, Phone, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/travelData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";
import { MagneticWrapper } from "./MagneticWrapper";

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
      setScrolled(window.scrollY > 36);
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
    `Hello ${BRAND.name}, I would like to enquire about booking a ride.`
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-[#09090B]/92 backdrop-blur-md border-b border-[#D2B47A]/18 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#09090B]/82 via-[#09090B]/35 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand Lockup */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#E7CFA0]"
          >
            <BrandMark
              size={36}
              className="text-[#D2B47A] transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg font-semibold tracking-[0.14em] text-[#FAF7F0] leading-none">
                {BRAND.name}
              </span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#D2B47A]/90">
                Guhagar · Ratnagiri
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <LayoutGroup id="primary-desktop-nav">
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-2 text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-200 ${
                      isActive
                        ? "text-[#E7CFA0]"
                        : "text-[#D8D2C5] hover:text-[#FAF7F0]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D2B47A]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-2 text-xs font-mono tracking-[0.08em] text-[#D8D2C5] hover:text-[#E7CFA0] transition-colors py-2 px-2"
            >
              <Phone className="h-3.5 w-3.5 text-[#D2B47A]" aria-hidden="true" />
              <span>{BRAND.phoneDisplay}</span>
            </a>

            <MagneticWrapper strength={8}>
              <Link
                href={bookHref}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#D2B47A]/70 bg-[#D2B47A] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B] transition-all duration-300 hover:bg-[#E7CFA0] hover:border-[#E7CFA0]"
              >
                <span>Book Now</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </MagneticWrapper>
          </div>

          {/* Mobile Action + Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href={bookHref}
              className="inline-flex min-h-[44px] items-center justify-center bg-[#D2B47A] px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#09090B]"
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
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center border border-[#D2B47A]/30 bg-[#121216]/80 text-[#FAF7F0] transition-colors hover:border-[#D2B47A]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native Top-Layer Navigation Drawer */}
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
            <div className="flex items-center justify-between border-b border-[#D2B47A]/20 pb-5">
              <div className="flex items-center gap-3">
                <BrandMark size={30} className="text-[#D2B47A]" />
                <div>
                  <p className="font-serif text-sm font-semibold tracking-[0.14em] text-[#FAF7F0]">
                    {BRAND.name}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#D2B47A]">
                    {BRAND.tagline}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center border border-[#D2B47A]/30 text-[#FAF7F0] hover:border-[#D2B47A]"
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
                        className={`flex min-h-[48px] items-center justify-between border-b border-white/5 px-2 text-base font-medium tracking-[0.06em] transition-colors ${
                          isActive
                            ? "text-[#E7CFA0]"
                            : "text-[#D8D2C5] hover:text-[#FAF7F0]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#D2B47A]/70" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/book"
                    onClick={closeDrawer}
                    className="flex min-h-[48px] items-center justify-between border-b border-white/5 px-2 text-base font-medium tracking-[0.06em] text-[#D2B47A]"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-8 space-y-3 border-t border-[#D2B47A]/20 pt-6">
            <a
              href={BRAND.phoneHref}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#D2B47A]/40 px-4 py-3 text-xs font-mono tracking-[0.12em] uppercase text-[#FAF7F0]"
            >
              <Phone className="h-4 w-4 text-[#D2B47A]" aria-hidden="true" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D2B47A] px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#09090B]"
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
