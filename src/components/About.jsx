import Image from "next/image";
import { Sprig, Blob, IconLeaf } from "./Decor";
import Reveal from "./Reveal";
import { ux, PHOTO } from "@/lib/media";

const STATS = [
  { value: "8 AM", label: "Doors Open" },
  { value: "₹1–200", label: "Per Person" },
  { value: "4.5★", label: "Regulars' Rating" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-28 overflow-hidden">
      <Sprig className="pointer-events-none absolute -left-4 top-16 w-20 h-36 opacity-20 rotate-6 hidden md:block" />

      <div className="shell grid lg:grid-cols-2 gap-14 items-center">
        {/* Image collage */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <Blob
              color="#a2d3a6"
              className="absolute -top-10 -left-10 w-28 h-28 opacity-90 animate-drift"
            />
            <div className="group media-frame relative h-[400px] sm:h-[460px] rounded-card overflow-hidden shadow-[var(--shadow-card)]">
              <Image
                src={ux(PHOTO.interior, { w: 900, h: 920 })}
                alt="The cosy interior of Blooming Tales"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover media-zoom"
              />
            </div>

            {/* Inset secondary photo */}
            <div className="absolute -bottom-8 -right-4 sm:right-6 w-40 sm:w-48 media-frame rounded-card overflow-hidden shadow-[var(--shadow-card)] ring-4 ring-cream-paper">
              <div className="relative h-32 sm:h-36">
                <Image
                  src={ux(PHOTO.counter, { w: 480, h: 360 })}
                  alt="Barista at the counter"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating rating chip */}
            <div className="absolute -top-6 right-6 bg-pure-white rounded-tag shadow-[var(--shadow-soft)] px-4 py-3 flex items-center gap-3">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-deep-indigo text-honey-gold">
                <IconLeaf className="w-5 h-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-xl text-deep-indigo">
                  Est. in BTM
                </span>
                <span className="block font-label text-[10px] uppercase tracking-[0.18em] text-burnt-orange">
                  A neighbourhood favourite
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow text-burnt-orange">Our Story</span>
            <h2 className="mt-4 display-tight text-deep-indigo text-[44px] sm:text-[56px]">
              A SMALL CORNER FOR
              <br />
              BIG, COSY STORIES
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 text-ink-black/70 leading-relaxed max-w-lg">
              Tucked into the buzz of BTM Layout, Blooming Tales is the kind of
              café you slip into for a quick coffee and leave hours later. We
              pour honest brews, plate up generous breakfasts and bake desserts
              worth lingering over.
            </p>
            <p className="mt-4 text-ink-black/70 leading-relaxed max-w-lg">
              No rush, no fuss — just warm light, good music and a menu that
              won't stretch your wallet. Pull up a chair; your tale starts here.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-8 space-y-3">
              {[
                "Freshly brewed coffee & specialty drinks",
                "All-day breakfast and hearty bites",
                "House-made desserts & bakes",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 grid place-items-center w-5 h-5 rounded-full bg-mint-sage/40 text-deep-indigo shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-ink-black/80">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-black/10 pt-6 max-w-md">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl text-deep-indigo">
                    {s.value}
                  </div>
                  <div className="font-label text-[11px] uppercase tracking-[0.16em] text-ink-black/60 mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
