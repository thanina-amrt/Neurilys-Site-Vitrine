"use client";

import { motion } from "framer-motion";

/**
 * Signature visual for Neurilys.
 *
 * A stylised eye "being read" by an AI network stands in for the broader
 * idea of AI-assisted medical diagnosis: a scanning line sweeps across it
 * like a tracking pass, a thin dashed ring orbits it like a targeting
 * reticle, and a small neural graph lives inside the iris, echoing the
 * logo mark. It's illustrative of the concept rather than tied to one
 * specific product line.
 *
 * Lash roots are sampled directly from the eyelid bezier curve, so they
 * start exactly on the lid edge and fan outward, never crossing into the
 * sclera. The lid curves are pulled further from the corners than a
 * typical almond eye, so the eye reads as open rather than squinting.
 */
export default function NeuralEye({ className = "" }: { className?: string }) {
  const nodes = [
    { x: 350, y: 200, r: 6.5, delay: 0 },
    { x: 318, y: 172, r: 3.5, delay: 0.15 },
    { x: 386, y: 174, r: 3.5, delay: 0.3 },
    { x: 304, y: 224, r: 3.5, delay: 0.45 },
    { x: 376, y: 234, r: 3.5, delay: 0.6 },
    { x: 400, y: 206, r: 3.5, delay: 0.75 },
  ];

  const edges = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [1, 3],
    [2, 4],
  ];

  // Roots sampled from the upper-lid bezier at t = 0.12 / 0.22 / 0.32 and
  // their mirror on the other side (curve is symmetric about x = 350), so
  // each lash starts exactly on the lid edge rather than floating above
  // it. Each lash is a tapered, curved sliver (not a straight line) that
  // curls up and outward, closer to a real lash than a flat needle, with
  // a varied length per position for a natural fan instead of a uniform
  // comb.
  const lashes = [
    { x: 103, y: 156, angle: -58, scale: 0.85 },
    { x: 160, y: 128, angle: -38, scale: 1.15 },
    { x: 224, y: 109, angle: -18, scale: 0.9 },
    { x: 476, y: 109, angle: 18, scale: 0.9 },
    { x: 540, y: 128, angle: 38, scale: 1.15 },
    { x: 597, y: 156, angle: 58, scale: 0.85 },
  ];

  return (
    <div className={className}>
      <svg
        viewBox="0 0 700 400"
        className="h-full w-full"
        role="img"
        aria-label="Illustration symbolisant le diagnostic médical assisté par intelligence artificielle"
      >
        <defs>
          <clipPath id="eyeClip">
            <path d="M50,200 C172,60 528,60 650,200 C528,340 172,340 50,200 Z" />
          </clipPath>
          <radialGradient id="backdrop" cx="50%" cy="50%" r="62%">
            <stop offset="0%" stopColor="#6bf2c4" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#6bf2c4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="irisGradient" cx="36%" cy="32%" r="78%">
            <stop offset="0%" stopColor="#3f8fdb" />
            <stop offset="50%" stopColor="#1b4f8f" />
            <stop offset="100%" stopColor="#091528" />
          </radialGradient>
          <linearGradient id="scanGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6bf2c4" stopOpacity="0" />
            <stop offset="50%" stopColor="#6bf2c4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#6bf2c4" stopOpacity="0" />
          </linearGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient backdrop for depth on a white section */}
        <circle cx="350" cy="200" r="230" fill="url(#backdrop)" />

        {/* Orbiting reticle ring, reads as "being tracked" */}
        <motion.circle
          cx="350"
          cy="200"
          r="182"
          fill="none"
          stroke="#1b6fc9"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="1 10"
          strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "350px 200px" }}
        />

        {/* Sclera, opened up (lid controls sit further from the corners) */}
        <path
          d="M50,200 C172,60 528,60 650,200 C528,340 172,340 50,200 Z"
          fill="#ffffff"
          stroke="#dbe3ea"
          strokeWidth="1.5"
        />

        {/* Soft under-eye shadow for depth */}
        <path
          d="M92,260 C218,318 482,318 608,260"
          fill="none"
          stroke="#123a66"
          strokeOpacity="0.06"
          strokeWidth="14"
          strokeLinecap="round"
        />

        {/* Lashes: tapered curved slivers rooted exactly on the lid curve,
            curling up and outward in a natural fan rather than flat pins */}
        <g fill="#123a66" opacity="0.55">
          {lashes.map((l, i) => (
            <path
              key={i}
              d="M0,0 C -1.5,-9 3,-15 6.5,-27 C 5,-16 2.5,-7 1.8,0 Z"
              transform={`translate(${l.x},${l.y}) rotate(${l.angle}) scale(${l.scale})`}
            />
          ))}
        </g>

        {/* Iris rim light */}
        <circle cx="350" cy="200" r="96" fill="none" stroke="#6bf2c4" strokeOpacity="0.3" strokeWidth="2" />
        {/* Iris */}
        <circle cx="350" cy="200" r="92" fill="url(#irisGradient)" />

        {/* Neural graph inside the iris */}
        <g strokeWidth="1" stroke="#6bf2c4" filter="url(#softGlow)">
          {edges.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              strokeOpacity={0.7}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 1.1, delay: 0.4 + i * 0.08, ease: "easeOut" }}
            />
          ))}
        </g>
        <g fill="#6bf2c4" filter="url(#softGlow)">
          {nodes.map((n, i) => (
            <motion.circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={n.r}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: n.delay, ease: "backOut" }}
              style={{ transformOrigin: `${n.x}px ${n.y}px` }}
            />
          ))}
          {nodes.map((n, i) => (
            <motion.circle
              key={`pulse-${i}`}
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill="none"
              stroke="#6bf2c4"
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{
                duration: 2.2,
                delay: 1.4 + n.delay,
                repeat: Infinity,
                repeatDelay: 1.6,
                ease: "easeOut",
              }}
              style={{ transformOrigin: `${n.x}px ${n.y}px` }}
            />
          ))}
        </g>

        {/* Pupil + highlight glint */}
        <circle cx="350" cy="200" r="23" fill="#050d18" />
        <circle cx="340" cy="189" r="6.5" fill="#ffffff" opacity="0.9" />
        <circle cx="361" cy="213" r="2.5" fill="#ffffff" opacity="0.4" />

        {/* Scan pass, clipped to the eye shape */}
        <g clipPath="url(#eyeClip)">
          <motion.rect
            x="0"
            width="700"
            height="120"
            fill="url(#scanGradient)"
            initial={{ y: -120 }}
            animate={{ y: 400 }}
            transition={{ duration: 3.4, delay: 1, repeat: Infinity, repeatDelay: 2.4, ease: "linear" }}
          />
        </g>

        {/* Eyelid lines, drawn on load */}
        <motion.path
          d="M50,200 C172,60 528,60 650,200"
          fill="none"
          stroke="#123a66"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
        <motion.path
          d="M50,200 C172,340 528,340 650,200"
          fill="none"
          stroke="#123a66"
          strokeWidth="2"
          strokeOpacity="0.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.1, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}