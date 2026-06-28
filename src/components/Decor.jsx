// Decorative, non-interactive SVG building blocks for the Blooming Tales site.
// Organic blobs use a single solid accent fill (per the design system — never
// gradients). Botanical line-art uses indigo/sky-blue strokes with no fill.

export function Blob({ className = "", color = "#ffc400", style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill={color}
        d="M44.7,-58.9C57.4,-49.7,66.4,-35.5,70.9,-19.8C75.4,-4.1,75.4,13.1,68.8,27.2C62.2,41.3,49,52.3,34.4,60.1C19.8,67.9,3.8,72.5,-12.9,71.4C-29.6,70.3,-47,63.5,-58.7,51.2C-70.4,38.9,-76.4,21.1,-76.9,3.1C-77.4,-14.9,-72.4,-33.1,-61.4,-43.7C-50.4,-54.3,-33.4,-57.3,-18.1,-59.1C-2.8,-60.9,11.2,-61.5,25.9,-65.5C40.6,-69.5,32,-68.1,44.7,-58.9Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

export function BlobSoft({ className = "", color = "#a2d3a6", style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill={color}
        d="M39.3,-62.7C52.4,-55.7,65.5,-47.3,72.9,-35.1C80.3,-22.9,82,-6.9,78.6,7.6C75.2,22.1,66.7,35.1,55.8,45.7C44.9,56.3,31.6,64.5,16.6,68.9C1.6,73.3,-15.1,73.9,-29.8,68.4C-44.5,62.9,-57.2,51.3,-65.3,37C-73.4,22.7,-76.9,5.7,-73.7,-9.7C-70.5,-25.1,-60.6,-38.9,-48.1,-46.8C-35.6,-54.7,-20.5,-56.7,-4.8,-50.3C10.9,-43.9,26.2,-69.7,39.3,-62.7Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

// A flowing wave that separates two colour fields. Fill = colour of the
// section BELOW the divider.
export function WaveDivider({ className = "", color = "#ffffff", flip = false }) {
  return (
    <div
      className={className}
      style={{ lineHeight: 0, transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-[60px] md:h-[100px]"
      >
        <path
          fill={color}
          d="M0,64 C180,112 360,16 540,32 C720,48 900,120 1080,104 C1260,88 1380,32 1440,40 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}

// Toile-style botanical sprig — pure indigo line, no fill.
export function Sprig({ className = "", color = "#234386", style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 200"
      fill="none"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M60 195 C60 150 60 90 60 20" />
      <path d="M60 150 C40 140 28 120 26 96 C46 100 58 122 60 150 Z" />
      <path d="M60 120 C80 112 92 92 94 70 C74 74 62 94 60 120 Z" />
      <path d="M60 86 C42 78 32 60 31 40 C49 44 58 62 60 86 Z" />
      <path d="M60 60 C78 54 88 38 90 20 C72 24 62 40 60 60 Z" />
      <circle cx="60" cy="16" r="6" />
    </svg>
  );
}

// A coffee-bean / leaf cluster line-art accent.
export function CoffeeSprig({ className = "", color = "#6aa8dc", style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 160 160"
      fill="none"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M30 130 C70 120 110 90 130 40" />
      <ellipse cx="58" cy="108" rx="13" ry="20" transform="rotate(-38 58 108)" />
      <path d="M52 116 C58 110 60 104 58 98" />
      <ellipse cx="92" cy="78" rx="13" ry="20" transform="rotate(-38 92 78)" />
      <path d="M86 86 C92 80 94 74 92 68" />
      <ellipse cx="120" cy="46" rx="11" ry="17" transform="rotate(-38 120 46)" />
      <path d="M115 53 C120 48 122 43 120 38" />
    </svg>
  );
}

/* ---------------------------- line icons ---------------------------- */

const iconBase = {
  fill: "none",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconCup({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
      <path d="M17 9h2.2a2.3 2.3 0 0 1 0 4.6H17" />
      <path d="M8 2.5c-.6.8-.6 1.7 0 2.5M12 2.5c-.6.8-.6 1.7 0 2.5" />
    </svg>
  );
}

export function IconCroissant({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <path d="M4 16c4 2 12 2 16 0l-3-7c-1 2-9 2-10 0L4 16Z" />
      <path d="M4 16l-1.5 3.5M20 16l1.5 3.5M8.5 9.5 7 6M15.5 9.5 17 6" />
    </svg>
  );
}

export function IconCake({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <path d="M4 21h16v-7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v7Z" />
      <path d="M4 15c1.5 1.5 3 1.5 4 0s2.5-1.5 4 0 2.5 1.5 4 0 2.5-1.5 4 0" />
      <path d="M12 8V5M12 4.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1Z" />
    </svg>
  );
}

export function IconLeaf({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <path d="M20 4C9 4 4 9 4 18c9 0 16-3 16-14Z" />
      <path d="M4 18c4-6 8-8 12-9" />
    </svg>
  );
}

export function IconClock({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconPin({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <path d="M12 21c4-4.5 7-8 7-11a7 7 0 1 0-14 0c0 3 3 6.5 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function IconPhone({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <path d="M6 3h3l1.5 5L8 9.5a12 12 0 0 0 6.5 6.5L16 14l5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-3Z" />
    </svg>
  );
}

export function IconArrow({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconChevronDown({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function IconStar({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L3.6 9.3l6.5-.9L12 2.5Z" />
    </svg>
  );
}

export function IconInstagram({ className = "", color = "currentColor" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" stroke={color} {...iconBase} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill={color} stroke="none" />
    </svg>
  );
}
