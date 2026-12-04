"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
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
          className="swami-preloader fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#FAF7F0] text-[#0B0B0E] pointer-events-none select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            <Image
              src="/images/swami-logo.png"
              alt={BRAND.name}
              width={260}
              height={95}
              priority
              className="h-20 sm:h-24 w-auto object-contain"
            />
            <div className="mt-1 h-0.5 w-48 overflow-hidden bg-[#D4AB48]/25">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#D4AB48]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
