import Image from "next/image";
import { Sprig, CoffeeSprig, Blob } from "./Decor";
import Reveal from "./Reveal";
import { ux, PHOTO } from "@/lib/media";

const PERKS = [
  {
    title: "Chill-Out Corners",
    desc: "Soft seating and quiet nooks made for long chats and longer coffees.",
  },
  {
    title: "Free-Flowing Wi-Fi",
    desc: "Bring your laptop, your book or your friends — stay as long as you like.",
  },
  {
    title: "Easy On The Wallet",
    desc: "Generous portions at ₹1–200 a head. Good food shouldn't cost a fortune.",
  },
  {
    title: "Made Fresh Daily",
    desc: "Brews pulled to order and bakes out of the oven, every single morning.",
  },
];

const MOODS = [
  "Breakfast",
  "Coffee Dates",
  "Work Sessions",
  "Catch-Ups",
  "Dessert Runs",
  "Me-Time",
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-28 overflow-hidden">
      <CoffeeSprig className="pointer-events-none absolute right-4 top-10 w-28 h-28 opacity-25 rotate-12 hidden md:block" />

      <div className="shell relative">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="eyebrow text-burnt-orange">The Vibe</span>
          <h2 className="mt-4 display-tight text-deep-indigo text-[44px] sm:text-[56px]">
            COME FOR THE COFFEE,
            <br />
            STAY FOR THE FEELING
          </h2>
          <p className="mt-5 text-ink-black/70 leading-relaxed">
            Blooming Tales is built for unhurried hours. Here's what makes the
            corner feel like yours.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PERKS.map((perk, i) => (
            <Reveal key={perk.title} delay={i * 90}>
              <div className="relative card-hairline p-6 h-full">
                <Blob
                  color={["#ffc400", "#ed7328", "#a2d3a6", "#6aa8dc"][i % 4]}
                  className="absolute -top-5 -right-5 w-16 h-16 opacity-90"
                />
                <span className="relative font-mega text-4xl text-deep-indigo/15">
                  0{i + 1}
                </span>
                <h3 className="relative mt-2 font-display text-xl tracking-wide text-deep-indigo">
                  {perk.title}
                </h3>
                <p className="relative mt-2 text-sm text-ink-black/65 leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Perfect-for panel with photo */}
        <Reveal delay={120}>
          <div className="mt-16 grid md:grid-cols-2 rounded-card overflow-hidden border border-black/5 bg-pure-white shadow-[var(--shadow-soft)]">
            <div className="group media-frame relative min-h-[260px]">
              <Image
                src={ux(PHOTO.seating, { w: 900, h: 700 })}
                alt="Cosy seating at Blooming Tales"
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover media-zoom"
              />
            </div>
            <div className="relative p-8 sm:p-10 overflow-hidden">
              <Sprig className="pointer-events-none absolute -right-2 -bottom-6 w-20 h-36 opacity-15 hidden sm:block" />
              <p className="relative font-label text-xs uppercase tracking-[0.22em] text-burnt-orange">
                Perfect for
              </p>
              <h3 className="relative mt-3 font-display text-3xl tracking-wide text-deep-indigo">
                ANY KIND OF DAY
              </h3>
              <div className="relative mt-6 flex flex-wrap gap-3">
                {MOODS.map((m) => (
                  <span
                    key={m}
                    className="px-5 py-2.5 rounded-tag border border-deep-indigo/15 font-label text-sm uppercase tracking-[0.14em] text-deep-indigo hover:bg-deep-indigo hover:text-pure-white transition-colors cursor-default"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
