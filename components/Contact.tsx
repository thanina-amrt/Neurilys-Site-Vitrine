"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

// Clé obtenue gratuitement sur https://web3forms.com (aucun backend requis,
// compatible avec l'export statique de Next.js).
const WEB3FORMS_ACCESS_KEY = "7e083b26-05ab-4a90-b224-8b071a588588";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "Nouveau message depuis le site Neurilys");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-navy py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <motion.div {...fadeUp}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint">
              Rejoindre l&apos;aventure
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Construisons ensemble la prochaine étape.
            </h2>
            <p className="mt-5 max-w-md font-body leading-relaxed text-white/60">
              Investisseurs, partenaires industriels, acteurs de santé,
              ingénieurs, chercheurs ou entrepreneurs&nbsp;: échangeons sur
              le développement de Neurilys en Algérie et en Afrique.
            </p>

            <div className="mt-8 space-y-4 border-l-2 border-mint/40 pl-5">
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
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            onSubmit={handleSubmit}
          >
            {/* Honeypot anti-spam : champ invisible, un bot le remplira, un humain non */}
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

            <div className="space-y-3.5">
              <div>
                <label htmlFor="name" className="font-body text-sm text-white/70">
                  Nom
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  disabled={status === "loading"}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-transparent px-4 py-2.5 font-body text-white placeholder:text-white/30 focus:border-mint disabled:opacity-50"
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
                  disabled={status === "loading"}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-transparent px-4 py-2.5 font-body text-white placeholder:text-white/30 focus:border-mint disabled:opacity-50"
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
                  rows={3}
                  disabled={status === "loading"}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-transparent px-4 py-2.5 font-body text-white placeholder:text-white/30 focus:border-mint disabled:opacity-50"
                  placeholder="Parlez-nous de votre projet"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-full bg-mint px-6 py-2.5 font-body text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {status === "loading" ? "Envoi en cours..." : "Envoyer le message"}
              </button>

              {status === "success" && (
                <p className="text-center font-body text-sm text-mint">
                  Message envoyé ! Nous vous répondrons rapidement.
                </p>
              )}
              {status === "error" && (
                <p className="text-center font-body text-sm text-red-400">
                  Une erreur est survenue. Réessayez ou écrivez-nous directement par email.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}