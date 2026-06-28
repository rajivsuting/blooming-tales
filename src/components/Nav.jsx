"use client";

import { useState, useEffect } from "react";
import { IconLeaf } from "./Decor";

const LINKS = [
  { href: "#about", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#experience", label: "The Vibe" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-paper/90 backdrop-blur-md border-b border-black/5"
          : "bg-transparent"
      }`}
    >
      <nav className="shell flex items-center justify-between h-20">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="grid place-items-center w-10 h-10 rounded-full bg-deep-indigo text-honey-gold transition-transform group-hover:rotate-12">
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

        <ul className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-label text-xs uppercase tracking-[0.2em] text-deep-indigo/80 hover:text-burnt-orange transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#visit" className="btn-primary hidden md:inline-flex">
          Find Us
        </a>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid place-items-center w-11 h-11 rounded-full border border-deep-indigo/20 text-deep-indigo"
        >
          <span className="relative block w-5 h-3">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-all ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 bg-cream-paper border-b border-black/5 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="shell flex flex-col py-4">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-label text-sm uppercase tracking-[0.2em] text-deep-indigo border-b border-black/5"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="#visit"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Find Us
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
