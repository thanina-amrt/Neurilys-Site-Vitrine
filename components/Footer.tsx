export default function Footer() {
  return (
    <footer className="bg-navy py-6">
      <div className="h-px w-full bg-gradient-to-r from-blue via-mint to-blue opacity-40" />
      <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-center md:flex-row md:px-10 md:text-left">
        <p className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-white">
          <img src="/logo3.svg" alt="Neurilys" className="h-5 w-auto" />
          NEURILYS
        </p>
        <p className="font-body text-xs text-white/40">
          © {new Date().getFullYear()} Neurilys. Nice, France · Algérie.
        </p>
      </div>
    </footer>
  );
}