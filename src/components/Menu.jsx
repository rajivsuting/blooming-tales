import Image from "next/image";
import { IconCup, IconCroissant, IconCake, IconLeaf, Blob } from "./Decor";
import Reveal from "./Reveal";
import { ux, PHOTO } from "@/lib/media";

const CATEGORIES = [
  {
    icon: IconCup,
    accent: "#234386",
    photo: PHOTO.beans,
    name: "Coffee & Brews",
    desc: "From a classic filter coffee to creamy lattes — pulled fresh and served warm.",
    items: [
      ["Filter Coffee", "₹60"],
      ["Cappuccino", "₹120"],
      ["Cold Coffee", "₹140"],
      ["Masala Chai", "₹50"],
    ],
  },
  {
    icon: IconCroissant,
    accent: "#ed7328",
    photo: PHOTO.frenchToast,
    name: "All-Day Breakfast",
    desc: "Hearty plates to start slow mornings right, served right through the day.",
    items: [
      ["Classic Toast & Eggs", "₹130"],
      ["Veg Sandwich", "₹110"],
      ["Pancake Stack", "₹160"],
      ["Poha / Upma", "₹70"],
    ],
  },
  {
    icon: IconCake,
    accent: "#a2d3a6",
    photo: PHOTO.cake,
    name: "Desserts & Bakes",
    desc: "House-made sweet things — the perfect full stop to any visit.",
    items: [
      ["Brownie", "₹90"],
      ["Cheesecake Slice", "₹160"],
      ["Choco Lava Cake", "₹150"],
      ["Cookies (2 pc)", "₹60"],
    ],
  },
  {
    icon: IconLeaf,
    accent: "#6aa8dc",
    photo: PHOTO.brunch,
    name: "& A Little More",
    desc: "Light bites, fresh coolers and small plates for sharing across the table.",
    items: [
      ["Fresh Lime Soda", "₹70"],
      ["Pasta Bowl", "₹180"],
      ["French Fries", "₹100"],
      ["Maggi, our way", "₹80"],
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="relative py-24 md:py-28 overflow-hidden">
      <Blob
        color="#ffc400"
        className="pointer-events-none absolute top-10 -right-20 w-64 h-64 opacity-70 animate-drift-slow"
      />

      <div className="shell relative">
        <Reveal className="max-w-2xl">
          <span className="eyebrow text-burnt-orange">What's Brewing</span>
          <h2 className="mt-4 display-tight text-deep-indigo text-[44px] sm:text-[56px]">
            A MENU TO LINGER OVER
          </h2>
          <p className="mt-5 text-ink-black/70 leading-relaxed">
            Everything's made to keep you comfortable and coming back — generous
            portions, friendly prices and flavours that feel like home.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.name} delay={i * 90}>
                <article className="group card-hairline overflow-hidden flex flex-col h-full">
                  <div className="media-frame relative h-40">
                    <Image
                      src={ux(cat.photo, { w: 600, h: 400 })}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 300px"
                      className="object-cover media-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                    <span
                      className="absolute -bottom-6 left-5 grid place-items-center w-12 h-12 rounded-full text-pure-white ring-4 ring-pure-white"
                      style={{ backgroundColor: cat.accent }}
                    >
                      <Icon className="w-6 h-6" />
                    </span>
                  </div>

                  <div className="p-6 pt-8 flex flex-col flex-1">
                    <h3 className="font-display text-2xl tracking-wide text-deep-indigo">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-black/60 leading-relaxed">
                      {cat.desc}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-black/10 space-y-3 flex-1">
                      {cat.items.map(([name, price]) => (
                        <li
                          key={name}
                          className="flex items-baseline justify-between gap-2"
                        >
                          <span className="text-sm text-ink-black/80">
                            {name}
                          </span>
                          <span className="flex-1 border-b border-dotted border-black/20 translate-y-[-3px]" />
                          <span className="font-label text-sm text-deep-indigo">
                            {price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-10 text-center font-label text-xs uppercase tracking-[0.18em] text-ink-black/50">
          A taste of the menu · prices indicative · ask our team for today's
          specials
        </p>
      </div>
    </section>
  );
}
