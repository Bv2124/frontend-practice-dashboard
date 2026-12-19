// Three small pure functions. Same input always gives the same output, no side effects.

// "Café au Lait!" -> "cafe-au-lait"
export function slugify(text) {
  return text
    .normalize("NFD") // split "é" into "e" + an accent mark
    .replace(/[\u0300-\u036f]/g, "") // drop the accent marks
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") // any run of other characters becomes one dash
    .replace(/^-+|-+$/g, ""); // no dash at the start or end
}

// 65 -> "1:05", 3723 -> "1:02:03". Throws a RangeError for negative or non-finite input.
export function formatDuration(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    throw new RangeError("seconds must be a non-negative finite number");
  }
  const whole = Math.floor(totalSeconds);
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const seconds = whole % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}

// chunk([1,2,3,4,5], 2) -> [[1,2],[3,4],[5]]. Does not change the input array.
export function chunk(items, size) {
  if (!Number.isInteger(size) || size < 1) throw new RangeError("size must be a positive integer");
  const result = [];
  for (let i = 0; i < items.length; i += size) result.push(items.slice(i, i + size));
  return result;
}
