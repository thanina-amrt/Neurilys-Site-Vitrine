"use client";

import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function Contact() {
  return (
    <section id="contact" className="bg-navy py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <motion.div {...fadeUp}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint">
              Rejoindre l&apos;aventure
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Construisons ensemble la prochaine étape.
            </h2>
            <p className="mt-5 max-w-md font-body leading-relaxed text-white/60">
              Investisseurs, partenaires, acteurs de santé, ingénieurs ou
              chercheurs&nbsp;: échangeons sur le développement de Neurilys
              en Algérie et en Afrique.
            </p>

            <div className="mt-10 space-y-4 border-l-2 border-mint/40 pl-5">
              <a
                href="mailto:salim.bouras@neurilys.com"
                className="block font-body text-white/80 transition-colors hover:text-mint"
              >
                <span className="block font-mono text-xs uppercase tracking-wide text-white/40">
                  Salim Bouras
                </span>
                salim.bouras@neurilys.com
              </a>
              <a
                href="mailto:docteur.terranti@neurilys.com"
                className="block font-body text-white/80 transition-colors hover:text-mint"
              >
                <span className="block font-mono text-xs uppercase tracking-wide text-white/40">
                  Dr Terranti Assia
                </span>
                docteur.terranti@neurilys.com
              </a>
            </div>
          </motion.div>

          <motion.form
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="font-body text-sm text-white/70">
                  Nom
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 w-full rounded-lg border border-white/15 bg-transparent px-4 py-3 font-body text-white placeholder:text-white/30 focus:border-mint"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label htmlFor="email" className="font-body text-sm text-white/70">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-lg border border-white/15 bg-transparent px-4 py-3 font-body text-white placeholder:text-white/30 focus:border-mint"
                  placeholder="vous@exemple.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="font-body text-sm text-white/70">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="mt-2 w-full rounded-lg border border-white/15 bg-transparent px-4 py-3 font-body text-white placeholder:text-white/30 focus:border-mint"
                  placeholder="Parlez-nous de votre projet"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-mint px-6 py-3 font-body text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Envoyer le message
              </button>
              <p className="font-body text-xs text-white/40">
                Gabarit à connecter à votre service d&apos;envoi
                d&apos;e-mails (Resend, Formspree, votre API…).
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
