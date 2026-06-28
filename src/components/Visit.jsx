import {
  IconPin,
  IconPhone,
  IconClock,
  IconArrow,
  Blob,
  BlobSoft,
  Sprig,
} from "./Decor";
import Reveal from "./Reveal";

const ADDRESS =
  "64, 7th Main Rd, Mahadeshwara Nagar, BTM Layout 2nd Stage, BTM Layout, Bengaluru, Karnataka 560076";
const PHONE_DISPLAY = "080 1568 2825";
const PHONE_TEL = "+918015682825";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Blooming Tales Cafe " + ADDRESS);

const CARDS = [
  {
    icon: IconPin,
    title: "Find Us",
    lines: [
      "64, 7th Main Rd, Mahadeshwara Nagar,",
      "BTM Layout 2nd Stage, Bengaluru,",
      "Karnataka 560076",
    ],
  },
  {
    icon: IconClock,
    title: "Opening Hours",
    lines: ["Open Daily", "From 8:00 AM", "Breakfast · Lunch · Coffee · Dessert"],
  },
  {
    icon: IconPhone,
    title: "Talk To Us",
    lines: ["Reservations & queries", PHONE_DISPLAY, "Walk-ins always welcome"],
  },
];

export default function Visit() {
  return (
    <section id="visit" className="relative bg-deep-indigo py-24 md:py-28 overflow-hidden">
      <Blob color="#ffc400" className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 opacity-25 animate-drift" />
      <BlobSoft color="#ed7328" className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 opacity-20" />
      <Sprig color="#6aa8dc" className="pointer-events-none absolute left-6 top-24 w-20 h-36 opacity-30 hidden md:block" />

      <div className="shell relative">
        <Reveal className="max-w-2xl">
          <span className="eyebrow text-honey-gold">Visit Us</span>
          <h2 className="mt-4 display-tight text-pure-white text-[44px] sm:text-[56px]">
            YOUR TABLE'S
            <br />
            WAITING
          </h2>
          <p className="mt-5 text-pure-white/75 leading-relaxed">
            Swing by the heart of BTM Layout. Whether it's a quick coffee or a
            slow afternoon, there's always a warm corner with your name on it.
          </p>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal
                key={card.title}
                delay={i * 100}
                className="rounded-card bg-pure-white/[0.06] border border-pure-white/10 p-7 backdrop-blur-sm transition-colors hover:bg-pure-white/[0.1]"
              >
                <span className="grid place-items-center w-12 h-12 rounded-full bg-honey-gold text-deep-indigo">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl tracking-wide text-pure-white">
                  {card.title}
                </h3>
                <div className="mt-3 space-y-1">
                  {card.lines.map((line) => (
                    <p key={line} className="text-sm text-pure-white/70 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-10 flex flex-wrap gap-4">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            Get Directions
            <IconArrow className="w-4 h-4" />
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="btn-outline !border-honey-gold !text-honey-gold hover:!bg-honey-gold hover:!text-deep-indigo"
          >
            <IconPhone className="w-4 h-4" />
            Call {PHONE_DISPLAY}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
