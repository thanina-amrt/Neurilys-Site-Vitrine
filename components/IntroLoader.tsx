"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Full-screen intro, played in two clean, sequential beats instead of one
 * big crossfade:
 *
 *   1. Logo holds, then fades out + settles inward, alone on white.
 *   2. Only once the logo is gone does the white curtain itself fade,
 *      revealing the site (which fades in on the same curve underneath).
 *
 * Splitting it this way avoids two circular focal points (the logo mark
 * and the hero's eye illustration) cross-fading on top of each other at
 * once, which is what read as a "shift" before. Only one thing moves at
 * a time. The scroll lock also compensates for the scrollbar's width so
 * releasing it doesn't nudge the page sideways. Respects reduced-motion
 * via the global CSS override, which collapses all durations to ~0.
 */
const HOLD_MS = 1500; // how long the logo stays fully visible
const LOGO_EXIT = 0.5; // logo fade/settle-out duration
const CURTAIN_FADE = 0.8; // overlay <-> site crossfade duration

export default function IntroLoader({ children }: { children: React.ReactNode }) {
  const [showLogo, setShowLogo] = useState(true);
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const timer = setTimeout(() => setShowLogo(false), HOLD_MS);
    return () => clearTimeout(timer);
  }, []);

  const releaseScroll = () => {
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  };

  return (
    <>
      <AnimatePresence onExitComplete={releaseScroll}>
        {showOverlay && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[100] grid place-items-center bg-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: CURTAIN_FADE, ease: "easeInOut" } }}
          >
            <AnimatePresence onExitComplete={() => setShowOverlay(false)}>
              {showLogo && (
                <motion.div
                  key="logo"
                  className="relative flex flex-col items-center"
                  exit={{
                    opacity: 0,
                    scale: 0.92,
                    transition: { duration: LOGO_EXIT, ease: "easeInOut" },
                  }}
                >
                  <motion.div
                    aria-hidden="true"
                    className="absolute h-64 w-64 rounded-full"
                    style={{ background: "radial-gradient(closest-side, #6bf2c4, transparent)" }}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 0.35, scale: 1.4 }}
                    transition={{ duration: 1.3, ease: "easeOut" }}
                  />

                  <motion.img
                    src="/logo.svg"
                    alt="Neurilys"
                    className="relative h-36 w-auto sm:h-44"
                    initial={{ opacity: 0, scale: 0.88, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />

                  <motion.span
                    aria-hidden="true"
                    className="relative mt-5 block h-px w-10 bg-mint"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showOverlay ? 0 : 1 }}
        transition={{ duration: CURTAIN_FADE, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </>
  );
}