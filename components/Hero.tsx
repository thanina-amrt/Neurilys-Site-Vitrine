"use client";

import { motion } from "framer-motion";
import LogoShowcase from "./LogoShowcase";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Subtle AI-motif background: a sparse field of nodes + connecting
          lines, faint enough to read as texture rather than a graphic. */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 700"
      >
        <g stroke="#123a66" strokeOpacity="0.08" strokeWidth="1">
          <line x1="80" y1="90" x2="220" y2="160" />
          <line x1="220" y1="160" x2="180" y2="280" />
          <line x1="220" y1="160" x2="340" y2="120" />
          <line x1="980" y1="80" x2="1100" y2="170" />
          <line x1="1100" y1="170" x2="1040" y2="300" />
          <line x1="1100" y1="170" x2="1180" y2="120" />
          <line x1="120" y1="560" x2="240" y2="500" />
          <line x1="240" y1="500" x2="300" y2="600" />
          <line x1="960" y1="560" x2="1080" y2="610" />
          <line x1="1080" y1="610" x2="1000" y2="660" />
        </g>
        <g fill="#1b6fc9" fillOpacity="0.14">
          <circle cx="80" cy="90" r="3" />
          <circle cx="220" cy="160" r="4" />
          <circle cx="180" cy="280" r="3" />
          <circle cx="340" cy="120" r="3" />
          <circle cx="980" cy="80" r="3" />
          <circle cx="1100" cy="170" r="4" />
          <circle cx="1040" cy="300" r="3" />
          <circle cx="1180" cy="120" r="3" />
          <circle cx="120" cy="560" r="3" />
          <circle cx="240" cy="500" r="4" />
          <circle cx="300" cy="600" r="3" />
          <circle cx="960" cy="560" r="3" />
          <circle cx="1080" cy="610" r="4" />
          <circle cx="1000" cy="660" r="3" />
        </g>
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #6bf2c4, transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #1b6fc9, transparent)" }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 md:gap-24 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue">
            Dispositifs médicaux · Intelligence artificielle
          </p>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-navy sm:text-5xl lg:text-6xl">
            L&apos;expertise clinique,
            <br />
            transformée en diagnostic&nbsp;
            <span className="text-blue">intelligent</span>.
          </h1>

          <p className="mt-6 max-w-md font-body text-lg leading-relaxed text-navy/70">
            Neurilys conçoit des dispositifs médicaux intelligents, pensés
            avec les professionnels de santé pour un diagnostic plus rapide,
            plus fiable et plus accessible.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#qui-sommes-nous"
              className="rounded-full bg-mint px-6 py-3 font-body text-sm font-semibold text-ink shadow-[0_8px_24px_-8px_rgba(107,242,196,0.7)] transition-transform hover:-translate-y-0.5"
            >
              Découvrir Neurilys
            </a>
            <a
              href="#contact"
              className="rounded-full border border-navy/15 px-6 py-3 font-body text-sm font-medium text-navy transition-colors hover:border-blue hover:text-blue"
            >
              Prendre contact
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ y: -10 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md cursor-default md:ml-6"
        >
          <LogoShowcase className="w-full" />
          <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.15em] text-navy/35">
            Diagnostic médical assisté par intelligence artificielle
          </p>
        </motion.div>
      </div>
    </section>
  );
}