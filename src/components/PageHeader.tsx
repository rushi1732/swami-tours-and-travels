import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description: string;
  currentPage: string;
}

export function PageHeader({
  eyebrow,
  title,
  italicWord,
  description,
  currentPage,
}: PageHeaderProps) {
  return (
    <section className="relative bg-[#0B0B0E] pt-14 pb-12 sm:pt-18 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#9D9689]"
        >
          <Link href="/" className="hover:text-[#F0CE76] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D4AB48]" aria-hidden="true" />
          <span className="text-[#F0CE76]">{currentPage}</span>
        </nav>

        <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#D4AB48]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl sm:text-6xl font-normal uppercase tracking-[-0.02em] text-[#FFFFFF]">
          {title}{" "}
          {italicWord && (
            <span className="italic font-normal text-[#F0CE76]">{italicWord}</span>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-lg leading-relaxed text-[#D8D2C5] font-light">
          {description}
        </p>
      </div>
      <div className="chess-strip-obsidian mt-10" aria-hidden="true" />
    </section>
  );
}
