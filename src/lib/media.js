// Centralised media references.
// Photos: Unsplash (free to use). Video: downloaded locally to /public.

const BASE = "https://images.unsplash.com/photo-";

// Build an Unsplash delivery URL with sensible defaults.
export function ux(id, { w = 1200, h, q = 80 } = {}) {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(w),
    q: String(q),
  });
  if (h) params.set("h", String(h));
  return `${BASE}${id}?${params.toString()}`;
}

export const PHOTO = {
  latte: "1495474472287-4d71bcdd2085", // latte art in a cup
  interior: "1559925393-8be0ec4767c8", // cosy cafe interior
  counter: "1554118811-1e0d58224f24", // coffee shop counter / barista
  pastries: "1481391319762-47dff72954d9", // pastries on display
  beans: "1509042239860-f550ce710b93", // coffee + beans
  cake: "1551024506-0bccd828d307", // dessert / cake slice
  frenchToast: "1484723091739-30a097e8f929", // breakfast toast
  croissant: "1525351484163-7529414344d8", // croissant
  pancakes: "1567620905732-2d1ec7ab7445", // pancake stack
  seating: "1517248135467-4c7edcad34c4", // cafe seating
  diningRoom: "1414235077428-338989a2e8c0", // warm restaurant interior
  dessertPlate: "1559056199-641a0ac8b55e", // plated dessert
  breakfastSpread: "1533089860892-a7c6f0a88666", // breakfast spread
  brunch: "1565958011703-44f9829ba187", // brunch plate
};

export const HERO_VIDEO = "/hero-cafe.mp4";
