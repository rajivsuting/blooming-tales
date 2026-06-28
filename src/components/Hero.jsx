import Image from "next/image";
import { BlobSoft, Sprig, CoffeeSprig, IconStar } from "./Decor";
import Reveal from "./Reveal";
import { ux, PHOTO, HERO_VIDEO } from "@/lib/media";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative bg-cream-paper overflow-hidden pt-28 lg:pt-0 lg:h-screen lg:flex lg:items-center"
    >
      {/* Decorative botanical + blob accents */}
      <BlobSoft
        color="#a2d3a6"
        className="pointer-events-none absolute -top-10 -left-24 w-80 h-80 opacity-70 animate-drift-slow"
      />
      <Sprig
        color="#234386"
        className="pointer-events-none absolute -left-6 top-32 w-28 h-52 opacity-50 -rotate-12 hidden md:block"
      />
      <CoffeeSprig
        color="#6aa8dc"
        className="pointer-events-none absolute left-1/3 bottom-6 w-28 h-28 opacity-45 rotate-6 hidden lg:block"
      />

      {/* Right half — split-screen video, feathered into the cream canvas */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, transparent 6%, rgba(0,0,0,0.15) 22%, rgba(0,0,0,0.55) 42%, #000 68%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, transparent 6%, rgba(0,0,0,0.15) 22%, rgba(0,0,0,0.55) 42%, #000 68%)",
        }}
      >
        <video
          className="w-full h-full object-cover animate-kenburns"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={ux(PHOTO.interior, { w: 1200 })}
          aria-hidden="true"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className="shell relative z-10 grid lg:grid-cols-2 items-center gap-10 pb-16 lg:pb-0">
        <div className="max-w-xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 eyebrow text-burnt-orange">
              <span className="inline-block w-8 h-px bg-burnt-orange" />
              BTM Layout · Bengaluru
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-5 display-tight text-deep-indigo text-[56px] sm:text-[76px] lg:text-[84px]">
              EVERY CUP
              <br />
              TELLS A TALE
            </h1>
          </Reveal>

          {/* Dotted divider */}
          <Reveal delay={150}>
            <div className="mt-5 flex items-center gap-2.5">
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  className="block w-1.5 h-1.5 rounded-full bg-deep-indigo/60"
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-4 font-script text-deep-indigo text-4xl sm:text-5xl leading-none">
              chill out, slow down, stay a while
            </p>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#menu" className="btn-primary">
                Explore the Menu
              </a>
              <a href="#visit" className="btn-outline">
                Plan a Visit
              </a>
            </div>
          </Reveal>

          <Reveal delay={420}>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="flex text-honey-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <IconStar key={i} className="w-4 h-4" />
                  ))}
                </span>
                <span className="font-label text-xs uppercase tracking-[0.16em] text-deep-indigo/70">
                  Loved by 83+ regulars
                </span>
              </div>
              <div className="h-6 w-px bg-black/10 hidden sm:block" />
              <p className="font-label text-xs uppercase tracking-[0.16em] text-deep-indigo/70">
                ₹1–200 · per person
              </p>
            </div>
          </Reveal>
        </div>

        {/* Mobile / tablet media (no full-bleed) */}
        <Reveal delay={200} className="lg:hidden">
          <div className="relative">
            <BlobSoft
              color="#ffc400"
              className="absolute -top-8 -right-6 w-28 h-28 opacity-90"
            />
            <div className="media-frame relative h-64 sm:h-80 rounded-card overflow-hidden shadow-[var(--shadow-card)]">
              <Image
                src={ux(PHOTO.interior, { w: 900, h: 700 })}
                alt="Inside Blooming Tales café"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
