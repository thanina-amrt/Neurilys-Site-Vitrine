"use client";

import { motion } from "framer-motion";
import AIPattern from "./AIPattern";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const PILLARS = [
  {
    title: "Diagnostic assisté par IA",
    body: "Des algorithmes entraînés sur des données cliniques pour lire des signaux complexes avec précision.",
    accent: "bg-blue",
  },
  {
    title: "Aide à l'orientation diagnostique",
    body: "Pensé pour généralistes, urgentistes et spécialistes, pour moins d'errance et d'examens évitables.",
    accent: "bg-mint",
  },
  {
    title: "Conçu avec les cliniciens",
    body: "Chaque fonctionnalité part d'un besoin observé au cabinet et à l'hôpital.",
    accent: "bg-blue",
  },
];

export default function Approach() {
  return (
    <section id="technologie" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <AIPattern className="-left-16 bottom-0 h-72 w-72" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.p {...fadeUp} className="font-mono text-xs uppercase tracking-[0.2em] text-blue">
          Notre technologie
        </motion.p>

        <motion.h2
          {...fadeUp}
          className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl"
        >
          Des dispositifs médicaux que les cliniciens comprennent
          immédiatement.
        </motion.h2>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.05 }}
          className="mt-5 max-w-2xl font-body leading-relaxed text-navy/60"
        >
          Des dispositifs médicaux qui intègrent le diagnostic assisté par
          intelligence artificielle, pour améliorer l&apos;orientation
          diagnostique dès les premières étapes de prise en charge.
        </motion.p>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              {...fadeUp}
              whileHover={{ y: -6, borderColor: "rgba(27,111,201,0.35)", transition: { duration: 0.15, ease: "easeOut" } }}
              transition={{ ...fadeUp.transition, delay: 0.1 + i * 0.08 }}
              className="rounded-2xl border border-navy/10 bg-white p-8 shadow-transparent transition-shadow hover:shadow-[0_16px_36px_-20px_rgba(18,58,102,0.35)]"
            >
              <span className={`block h-1 w-8 rounded-full ${pillar.accent}`} aria-hidden="true" />
              <h3 className="mt-5 font-display text-lg font-semibold text-navy">
                {pillar.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-navy/60">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}