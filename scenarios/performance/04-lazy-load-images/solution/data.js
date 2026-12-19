// Fake photo data. To keep the demo offline and deterministic, every "photo" is an
// inline SVG data URL. In a real app `src` would be a normal image URL.
const COLORS = ["#5b8def", "#e0a040", "#4caf67", "#d9534f", "#8e6bd8", "#2aa7a1"];

function makeSvg(n, color) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">` +
    `<rect width="400" height="300" fill="${color}"/>` +
    `<text x="200" y="165" font-size="64" text-anchor="middle" fill="white" font-family="sans-serif">${n}</text>` +
    `</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PHOTOS = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  alt: `Photo number ${i + 1}`,
  src: makeSvg(i + 1, COLORS[i % COLORS.length]),
  width: 400,
  height: 300,
}));
