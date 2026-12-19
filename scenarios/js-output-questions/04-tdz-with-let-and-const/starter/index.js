// TODO: write your prediction first. Add it here as comments, then press Run.
// Prediction:

try {
  console.log(early);
} catch (e) {
  console.log("1.", e.name + ":", e.message);
}
let early = "now initialised";
console.log("2. after declaration:", early);

const level = "outer";
{
  try {
    console.log("3. inside block:", level);
  } catch (e) {
    console.log("3.", e.name + ":", e.message);
  }
  const level = "inner";
  console.log("4. after inner declaration:", level);
}

console.log("5. typeof missing:", typeof neverDeclared);
try {
  console.log(typeof late);
} catch (e) {
  console.log("6.", e.name + ":", e.message);
}
let late = 1;

function pair(a = b, b = 2) {
  return [a, b];
}
try {
  pair();
} catch (e) {
  console.log("7.", e.name + ":", e.message);
}
console.log("8. pair(1):", pair(1).join(","));
