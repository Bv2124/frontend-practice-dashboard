// Pure helper. Converts text typed by the user between scales ("c" or "f").
// Returns "" when the input is empty or not a number.
export function convert(text, from, to) {
  const input = parseFloat(text);
  if (Number.isNaN(input)) return "";
  if (from === to) return text;
  const output = from === "c" ? (input * 9) / 5 + 32 : ((input - 32) * 5) / 9;
  return String(Math.round(output * 100) / 100);
}
