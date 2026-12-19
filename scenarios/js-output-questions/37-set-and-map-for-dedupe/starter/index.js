// TODO: write your prediction first, as comments, before you press Run.
// Prediction:

const values = [1, 2, 2, "2", NaN, NaN, 0, -0, 3, 1];
console.log("1.", [...new Set(values)]);

console.log("2.", new Set([{ a: 1 }, { a: 1 }]).size);

console.log("3.", values.indexOf(NaN), values.includes(NaN));

const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "C" },
];
const byId = new Map(users.map((u) => [u.id, u]));
console.log("4.", [...byId.values()].map((u) => u.name));

const seen = new Set();
const firstWins = users.filter((u) => {
  if (seen.has(u.id)) return false;
  seen.add(u.id);
  return true;
});
console.log("5.", firstWins.map((u) => u.name));

console.log("6.", [...new Set("hello")].join(""));

const s = new Set([1, 2]);
s.add(2).add(3);
console.log("7.", s.size, [...s]);

const m = new Map([[1, "a"]]);
m.set("1", "b");
m.set(NaN, "c");
console.log("8.", m.size, m.get(1), m.get("1"), m.get(NaN));
