"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#qui-sommes-nous", label: "Qui sommes-nous" },
  { href: "#expertise", label: "Expertise" },
  { href: "#technologie", label: "Technologie" },
  { href: "#vision", label: "Vision" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? "border-navy/10 bg-white/95 shadow-[0_1px_0_rgba(18,58,102,0.04)] backdrop-blur-md"
          : "border-navy/[0.06] bg-white/70 backdrop-blur-sm"
      }`}
    >
      {/* Thin brand gradient rule keeps the bar legible even against a white hero */}
      <div className="h-[2px] w-full bg-gradient-to-r from-blue via-mint to-blue opacity-70" />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-navy">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-navy">
            <span className="h-2 w-2 rounded-full bg-mint" />
          </span>
          NEURILYS
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-navy/70 transition-colors hover:text-blue"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-mint px-5 py-2 font-body text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            Nous contacter
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy md:hidden"
          >
            <span className="sr-only">Menu</span>
            {open ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                <path d="M0 1H18M0 7H18M0 13H18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-navy/10 bg-white px-6 pb-6 pt-2 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 font-body text-base text-navy/80 transition-colors hover:bg-navy/5 hover:text-blue"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-mint px-5 py-3 text-center font-body text-sm font-semibold text-ink"
          >
            Nous contacter
          </a>
        </nav>
      )}
    </header>
  );
}
