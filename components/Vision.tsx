"use client";

import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function Vision() {
  return (
    <section id="vision" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <motion.p {...fadeUp} className="font-mono text-xs uppercase tracking-[0.2em] text-blue">
          Notre vision
        </motion.p>

        <motion.span
          {...fadeUp}
          aria-hidden="true"
          className="mt-4 block font-display text-6xl leading-none text-mint"
        >
          &ldquo;
        </motion.span>

        <motion.blockquote
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.05 }}
          className="-mt-3 border-t-2 border-blue/20 pt-6 font-display text-2xl font-medium leading-snug text-navy sm:text-3xl"
        >
          Nous construisons un pont entre les talents de notre diaspora et le
          potentiel de notre nation.
        </motion.blockquote>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="mx-auto mt-8 max-w-2xl font-body leading-relaxed text-navy/70"
        >
          Nous croyons en une Afrique capable de produire sa propre
          innovation médicale. Neurilys bâtit, depuis l&apos;Algérie, une
          technologie au service des patients et des professionnels de
          santé du continent et au-delà.
        </motion.p>
      </div>
    </section>
  );
}
