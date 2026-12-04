"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BrandMark } from "./BrandMark";
import { BRAND } from "@/data/travelData";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyShown = sessionStorage.getItem("swami_preloader_shown");
    sessionStorage.setItem("swami_preloader_shown", "1");

    const delay = prefersReduced || alreadyShown ? 0 : 620;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, delay);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="swami-preloader"
          aria-hidden="true"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            opacity: 0.96,
            transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
          }}
          className="swami-preloader fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#09090B] text-[#FAF7F0] pointer-events-none select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            <BrandMark size={46} className="text-[#D2B47A]" />
            <div className="space-y-1.5">
              <p className="font-serif text-xl sm:text-2xl tracking-[0.22em] uppercase text-[#FAF7F0]">
                {BRAND.name}
              </p>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#D2B47A]">
                {BRAND.tagline}
              </p>
            </div>
            <div className="mt-2 h-px w-44 overflow-hidden bg-[#D2B47A]/20">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#D2B47A]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
