// Fake product data and the filtering logic. Given: you do not need to change this file.
export const CATEGORIES = ["all", "books", "games", "music"];
export const PAGE_SIZE = 4;

const PRODUCTS = [
  { id: 1, name: "Mouse Pad XL", category: "games", price: 15 },
  { id: 2, name: "Mechanical Keyboard", category: "games", price: 90 },
  { id: 3, name: "Gaming Mouse", category: "games", price: 45 },
  { id: 4, name: "Clean Code", category: "books", price: 30 },
  { id: 5, name: "Refactoring", category: "books", price: 40 },
  { id: 6, name: "The Pragmatic Programmer", category: "books", price: 35 },
  { id: 7, name: "Jazz Classics", category: "music", price: 12 },
  { id: 8, name: "Lo-fi Beats", category: "music", price: 9 },
  { id: 9, name: "Headphones", category: "music", price: 60 },
  { id: 10, name: "Joystick", category: "games", price: 25 },
  { id: 11, name: "Design Patterns", category: "books", price: 50 },
  { id: 12, name: "Studio Monitor", category: "music", price: 140 },
];

/** Filters, sorts by price and paginates. `page` is clamped to the last page. */
export function getProducts({ q, category, sort, page }) {
  const needle = q.trim().toLowerCase();
  let list = PRODUCTS.filter(
    (p) => (category === "all" || p.category === category) && p.name.toLowerCase().includes(needle)
  );
  list = [...list].sort((a, b) => (sort === "desc" ? b.price - a.price : a.price - b.price));
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  return { items: list.slice(start, start + PAGE_SIZE), total: list.length, totalPages, page: safePage };
}
