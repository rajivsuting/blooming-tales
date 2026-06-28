import { IconLeaf, IconInstagram, IconPin, IconPhone } from "./Decor";

const NAV = [
  { href: "#about", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#experience", label: "The Vibe" },
  { href: "#visit", label: "Visit" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-cream-paper border-t border-black/10">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-deep-indigo text-honey-gold">
                <IconLeaf className="w-5 h-5" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-2xl tracking-wide text-deep-indigo">
                  BLOOMING TALES
                </span>
                <span className="block font-label text-[10px] tracking-[0.32em] uppercase text-burnt-orange">
                  Café &amp; Restaurant
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-ink-black/60 leading-relaxed">
              A cosy little café in BTM Layout for breakfast, desserts, coffee
              and everything good in between.
            </p>
            <p className="mt-4 font-script text-2xl text-burnt-orange">
              See you soon!
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-label text-xs uppercase tracking-[0.22em] text-deep-indigo">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ink-black/70 hover:text-burnt-orange transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Reach us */}
          <div>
            <h3 className="font-label text-xs uppercase tracking-[0.22em] text-deep-indigo">
              Reach Us
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3 text-sm text-ink-black/70">
                <IconPin className="w-4 h-4 mt-0.5 text-burnt-orange shrink-0" />
                64, 7th Main Rd, Mahadeshwara Nagar, BTM Layout 2nd Stage,
                Bengaluru 560076
              </li>
              <li className="flex items-center gap-3 text-sm text-ink-black/70">
                <IconPhone className="w-4 h-4 text-burnt-orange shrink-0" />
                <a href="tel:+918015682825" className="hover:text-burnt-orange transition-colors">
                  080 1568 2825
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href="#top"
                aria-label="Instagram"
                className="grid place-items-center w-10 h-10 rounded-full border border-deep-indigo/20 text-deep-indigo hover:bg-deep-indigo hover:text-pure-white transition-colors"
              >
                <IconInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-label text-xs uppercase tracking-[0.16em] text-ink-black/50">
            © {year} Blooming Tales · BTM Layout, Bengaluru
          </p>
          <p className="font-label text-xs uppercase tracking-[0.16em] text-ink-black/40">
            Brewed with care ☕
          </p>
        </div>
      </div>
    </footer>
  );
}
