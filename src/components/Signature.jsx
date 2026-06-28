import Image from "next/image";
import { IconClock, IconArrow, BlobSoft } from "./Decor";
import Reveal from "./Reveal";
import { ux, PHOTO } from "@/lib/media";

const FEATURED = [
  {
    tag: "Most Loved",
    name: "The Blooming Breakfast",
    note: "Eggs, toast, fresh fruit & a brew of your choice.",
    time: "Served till noon",
    photo: PHOTO.pancakes,
  },
  {
    tag: "Barista's Pick",
    name: "Slow-Brew Filter Coffee",
    note: "South-Indian classic, frothed and poured tall.",
    time: "All day",
    photo: PHOTO.latte,
  },
  {
    tag: "Sweet Ending",
    name: "Warm Choco Lava Cake",
    note: "Gooey centre, dusted cocoa, best shared (or not).",
    time: "Freshly baked",
    photo: PHOTO.dessertPlate,
  },
];

export default function Signature() {
  return (
    <section className="relative bg-burnt-orange py-20 md:py-24 overflow-hidden">
      <BlobSoft
        color="#ffc400"
        className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 opacity-30 animate-drift-slow"
      />

      <div className="shell relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <Reveal className="max-w-xl">
            <span className="eyebrow text-pure-white/80">Signature Plates</span>
            <h2 className="mt-4 display-tight text-pure-white text-[44px] sm:text-[56px]">
              THE ONES WE'RE
              <br />
              KNOWN FOR
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-pure-white/85 leading-relaxed">
              A handful of favourites the regulars keep ordering — the heart of
              our little story, plated fresh.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {FEATURED.map((item, i) => (
            <Reveal key={item.name} delay={i * 110}>
              <article className="group bg-pure-white rounded-card overflow-hidden shadow-[var(--shadow-card)] h-full flex flex-col">
                <div className="media-frame relative h-48">
                  <Image
                    src={ux(item.photo, { w: 700, h: 480 })}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover media-zoom"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center font-label text-[11px] uppercase tracking-[0.18em] bg-deep-indigo text-pure-white px-3 py-1.5 rounded-tag">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-2xl tracking-wide text-deep-indigo">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-ink-black/65 leading-relaxed flex-1">
                    {item.note}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
                    <span className="flex items-center gap-2 font-label text-xs uppercase tracking-[0.14em] text-burnt-orange">
                      <IconClock className="w-4 h-4" />
                      {item.time}
                    </span>
                    <IconArrow className="w-5 h-5 text-deep-indigo transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-12 text-center">
          <a href="#visit" className="btn-ghost">
            Come Taste For Yourself
            <IconArrow className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
