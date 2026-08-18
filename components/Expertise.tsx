"use client";

import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const TIMELINE = [
  "Ancien Chirurgien des Hôpitaux de Paris (AP-HP)",
  "Ancien Praticien Hospitalier, Hôpital Rothschild AP-HP",
  "Ancienne Assistante Spécialiste, Pitié-Salpêtrière AP-HP",
  "Ancien Chef de Clinique des Universités, CHRU de Lille",
  "Thèse de doctorat consacrée à l'implant cochléaire",
];

export default function Expertise() {
  return (
    <section id="expertise" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-5">
          <motion.div {...fadeUp} className="md:col-span-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue">
              Expertise clinique
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
              Un parcours exclusivement dédié à l&apos;otoneurologie.
            </h2>
            <p className="mt-5 font-body leading-relaxed text-navy/70">
              Un parcours hospitalo-universitaire réalisé en otologie,
              otoneurologie et chirurgie de l&apos;oreille, le socle
              clinique de chaque décision produit de Neurilys.
            </p>
          </motion.div>

          <motion.ol
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="relative md:col-span-3"
          >
            {TIMELINE.map((item, i) => (
              <li key={item} className="relative flex items-start gap-5 pb-8 pl-2 last:pb-0">
                {i !== TIMELINE.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-4 h-full w-px bg-navy/10"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`relative mt-1 h-3.5 w-3.5 shrink-0 rounded-full ring-4 ring-white ${
                    i % 2 === 0 ? "bg-blue" : "bg-mint"
                  }`}
                />
                <span className="font-body text-navy/80">{item}</span>
              </li>
            ))}
          </motion.ol>
        </div>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.15 }}
          className="mt-16 flex flex-col gap-6 rounded-2xl border-l-2 border-mint bg-paper p-8 sm:flex-row sm:items-center sm:gap-10"
        >
          <p className="shrink-0 font-mono text-xs uppercase tracking-[0.15em] text-blue sm:w-32">
            Depuis 2018
          </p>
          <p className="font-body leading-relaxed text-navy/70">
            Pratique libérale à Nice, fondatrice d&apos;un centre
            d&apos;explorations fonctionnelles otoneurologiques, activité
            dédiée aux vertiges, troubles vestibulaires, acouphènes et
            surdités.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
