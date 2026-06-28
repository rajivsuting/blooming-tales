const ITEMS = [
  "Fresh Brews",
  "All-Day Breakfast",
  "Decadent Desserts",
  "Slow Mornings",
  "Pocket-Friendly",
  "Cosy Corners",
  "Filter Coffee",
  "Good Company",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="bg-deep-indigo py-4 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {row.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="font-label text-pure-white uppercase tracking-[0.24em] text-sm px-7">
              {item}
            </span>
            <span className="text-honey-gold text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
