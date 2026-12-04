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
    <section className="relative bg-[#09090B] pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-[#D2B47A]/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(210,180,122,0.09),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#9D9689]">
          <Link href="/" className="hover:text-[#E7CFA0] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D2B47A]" aria-hidden="true" />
          <span className="text-[#E7CFA0]">{currentPage}</span>
        </nav>

        <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#D2B47A]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl sm:text-6xl font-medium tracking-tight text-[#FAF7F0]">
          {title}{" "}
          {italicWord && (
            <span className="italic font-normal text-[#E7CFA0]">{italicWord}</span>
          )}
        </h1>
        <p className="mt-5 max-w-2xl text-sm sm:text-lg leading-relaxed text-[#D8D2C5] font-light">
          {description}
        </p>
      </div>
    </section>
  );
}
