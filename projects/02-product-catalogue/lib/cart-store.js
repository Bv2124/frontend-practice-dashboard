/**
 * WHAT:  A shopping cart saved in a local JSON file (data/cart.json).
 * WHY:   Shows server-side state without a database. The cart survives a page refresh.
 * HOW:
 *   1. The file stores only { productId, qty } lines. It never stores names or prices.
 *   2. getCart() joins those lines with the product list to build the response and the total.
 *   3. Every write goes through a queue, then a temp file + rename, so it never ends half-written.
 * EDGE CASES: missing file, unknown product, qty below 1, qty above the limit.
 * WHY NO PRICES IN THE FILE: the server is the source of truth. If a price changes, the cart
 *      shows the new price. Never trust a price sent by the browser.
 * NOTE:  There is ONE shared cart (no users). A real shop would key the cart by session or user.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { findProduct } from "./products";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "cart.json");
export const MAX_QTY = 20;

// COMMON MISTAKE: two requests reading and writing at once overwrite each other.
// The queue makes each operation wait for the one before it.
let queue = Promise.resolve();
function exclusive(task) {
  const run = queue.then(task, task);
  queue = run.catch(() => {});
  return run;
}

async function readLines() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return []; // first run, or the file was deleted
  }
}

async function writeLines(lines) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(lines, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

// Turn stored lines into what the UI needs: product details, line totals and a grand total.
function toCart(lines) {
  const items = lines
    .map((line) => {
      const product = findProduct(line.productId);
      if (!product) return null; // the product was removed from the catalogue: drop the line
      return { product, qty: line.qty, lineCents: product.priceCents * line.qty };
    })
    .filter(Boolean);
  return {
    items,
    totalItems: items.reduce((sum, i) => sum + i.qty, 0),
    totalCents: items.reduce((sum, i) => sum + i.lineCents, 0),
  };
}

export const getCart = () => exclusive(async () => toCart(await readLines()));

// Add `qty` of a product. Adding an existing product increases its quantity.
// Returns null when the product does not exist (the route answers 404).
export const addToCart = (productId, qty = 1) =>
  exclusive(async () => {
    if (!findProduct(productId)) return null;
    const lines = await readLines();
    const line = lines.find((l) => l.productId === productId);
    if (line) line.qty = Math.min(MAX_QTY, line.qty + qty);
    else lines.push({ productId, qty: Math.min(MAX_QTY, qty) });
    await writeLines(lines);
    return toCart(lines);
  });

// Set an exact quantity. Returns null when the product is not in the cart.
export const setQuantity = (productId, qty) =>
  exclusive(async () => {
    const lines = await readLines();
    const line = lines.find((l) => l.productId === productId);
    if (!line) return null;
    line.qty = Math.min(MAX_QTY, qty);
    await writeLines(lines);
    return toCart(lines);
  });

// Remove one product line. Returns null when it was not in the cart.
export const removeFromCart = (productId) =>
  exclusive(async () => {
    const lines = await readLines();
    const next = lines.filter((l) => l.productId !== productId);
    if (next.length === lines.length) return null;
    await writeLines(next);
    return toCart(next);
  });

export const clearCart = () =>
  exclusive(async () => {
    await writeLines([]);
    return toCart([]);
  });
