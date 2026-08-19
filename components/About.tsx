"use client";

import { motion } from "framer-motion";
import AIPattern from "./AIPattern";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function About() {
  return (
    <section id="qui-sommes-nous" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <AIPattern className="-right-10 -top-10 h-64 w-64" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.p {...fadeUp} className="font-mono text-xs uppercase tracking-[0.2em] text-blue">
          Qui sommes-nous
        </motion.p>

        <motion.h2
          {...fadeUp}
          className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl"
        >
          Une aventure humaine, familiale et entrepreneuriale.
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.div
            {...fadeUp}
            className="rounded-2xl border border-blue/15 bg-white p-8"
          >
            <p className="font-body leading-relaxed text-navy/80">
              Neurilys est née de l&apos;union d&apos;un couple dans la vie
              comme dans le travail&nbsp;: d&apos;un côté l&apos;expertise
              clinique du terrain, de l&apos;autre la capacité à transformer
              des besoins médicaux concrets en outils technologiques utiles.
            </p>
            <p className="mt-4 font-body leading-relaxed text-navy/80">
              Fondée à Nice il y a plus de 18 mois, Neurilys est aujourd&apos;hui
              portée par une ambition de développement international,
              notamment en Algérie.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="rounded-2xl border border-mint/25 bg-white p-8"
          >
            <p className="font-body leading-relaxed text-navy/80">
              Nous avons vu des patients passer d&apos;un médecin à un autre
              sans réponse claire, simplement parce que les outils
              spécialisés restaient difficiles d&apos;accès en première
              ligne.
            </p>
            <p className="mt-4 font-body leading-relaxed text-navy/80">
              À travers Neurilys, nous voulons construire une médecine plus
              rapide, plus accessible et plus efficiente, où l&apos;intelligence
              artificielle vient soutenir l&apos;expertise médicale sans
              jamais remplacer l&apos;humain.
            </p>
          </motion.div>
        </div>

        {/* Founders */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <motion.div
            {...fadeUp}
            className="rounded-2xl border-l-2 border-mint bg-navy p-8 text-white"
          >
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-mint">
              Co-fondatrice
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold">
              Dr Assia Terranti
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-white/70">
              Chirurgien ORL, spécialisée en otologie et otoneurologie.
              Pratique consacrée aux vertiges et troubles de
              l&apos;équilibre.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="rounded-2xl border-l-2 border-blue bg-navy p-8 text-white"
          >
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-mint">
              Co-fondateur
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold">
              Salim Bouras
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-white/70">
              Ingénieur et entrepreneur dans les technologies médicales et de
              l&apos;audition, à l&apos;interface entre santé et IA.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
