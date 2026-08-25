"use client";

import { motion } from "framer-motion";

/**
 * Signature visual for the hero: the Neurilys mark itself, staged as a
 * living diagnostic instrument rather than a static image.
 *
 * The logo turns very slowly on its own axis — a deliberate nod to the
 * vertigo/balance disorders Neurilys diagnoses, not just motion for its
 * own sake. Around it: a breathing halo, two counter-rotating dashed
 * rings (reads as a targeting/scanning reticle, echoing the AI-assisted
 * diagnosis theme), six small nodes orbiting like a neural graph, and
 * soft sonar pulses expanding outward. Everything is quiet enough to sit
 * behind the logo rather than compete with it — one signature gesture
 * (the slow spin), not a pile of separate effects.
 */
export default function LogoShowcase({ className = "" }: { className?: string }) {
  const orbitNodes = [
    { angle: 0, delay: 0 },
    { angle: 60, delay: 0.2 },
    { angle: 120, delay: 0.4 },
    { angle: 180, delay: 0.6 },
    { angle: 240, delay: 0.8 },
    { angle: 300, delay: 1.0 },
  ];
  const orbitRadius = 178;

  return (
    <div className={`relative aspect-square ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 480 480"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="logoGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#6bf2c4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#6bf2c4" stopOpacity="0" />
          </radialGradient>
          <filter id="nodeGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient halo, breathing gently */}
        <motion.circle
          cx="240"
          cy="240"
          r="190"
          fill="url(#logoGlow)"
          animate={{ scale: [1, 1.08, 1], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "240px 240px" }}
        />

        {/* Sonar pulses, expanding and fading */}
        {[0, 1.8].map((delay, i) => (
          <motion.circle
            key={`pulse-${i}`}
            cx="240"
            cy="240"
            r="86"
            fill="none"
            stroke="#6bf2c4"
            strokeWidth="1.5"
            initial={{ scale: 0.7, opacity: 0.5 }}
            animate={{ scale: 2.15, opacity: 0 }}
            transition={{ duration: 3.6, repeat: Infinity, delay, ease: "easeOut" }}
            style={{ transformOrigin: "240px 240px" }}
          />
        ))}

        {/* Outer dashed reticle ring */}
        <motion.circle
          cx="240"
          cy="240"
          r="208"
          fill="none"
          stroke="#1b6fc9"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="1 10"
          strokeLinecap="round"
          animate={{ rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "240px 240px" }}
        />

        {/* Inner fine ring, counter-rotating */}
        <motion.circle
          cx="240"
          cy="240"
          r="150"
          fill="none"
          stroke="#123a66"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="2 7"
          animate={{ rotate: 360 }}
          transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "240px 240px" }}
        />

        {/* Orbiting AI nodes, echoing the neural-network motif used elsewhere on the site */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "240px 240px" }}
        >
          {orbitNodes.map((n, i) => {
            const rad = (n.angle * Math.PI) / 180;
            const cx = Number((240 + orbitRadius * Math.cos(rad)).toFixed(2));
            const cy = Number((240 + orbitRadius * Math.sin(rad)).toFixed(2));
            return (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r={3.5}
                fill="#6bf2c4"
                filter="url(#nodeGlow)"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: n.delay, ease: "easeInOut" }}
              />
            );
          })}
        </motion.g>
      </svg>

      {/* The mark itself: a slow, continuous turn (vertigo/balance, read
          literally) plus a subtle breathing scale, so it feels alive
          without ever spinning fast enough to be gimmicky. */}
      <motion.img
        src="/logo2.svg"
        alt="Neurilys"
        className="absolute inset-0 m-auto w-[64%]"
        style={{ transformOrigin: "50% 50%" }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1, rotate: 360 }}
        transition={{
          opacity: { duration: 0.8, ease: "easeOut" },
          scale: { duration: 0.8, ease: "easeOut" },
          rotate: { duration: 50, repeat: Infinity, ease: "linear", delay: 0.8 },
        }}
        whileHover={{ scale: 1.06 }}
      />
    </div>
  );
}