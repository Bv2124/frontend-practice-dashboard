# Generators

What does this program print? Write your prediction first, then press **Run**.

```js
function* gen() {
  console.log("A. start");
  const x = yield 1;
  console.log("B. got", x);
  const y = yield x * 2;
  console.log("C. got", y);
  return "done";
}

const it = gen();
console.log("1. created, nothing ran yet");

console.log("2.", it.next("ignored"));

console.log("3.", it.next(10));

console.log("4.", it.next(5));

console.log("5.", it.next());

function* three() {
  yield 1;
  yield 2;
  return 3;
}
console.log("6.", [...three()]);

function* naturals() {
  let n = 1;
  while (true) yield n++;
}
const firstThree = [];
for (const n of naturals()) {
  if (n > 3) break;
  firstThree.push(n);
}
console.log("7.", firstThree);

function* letters() {
  yield "a";
  yield* ["b", "c"];
  yield "d";
}
console.log("8.", Array.from(letters()));
```

Trace which lines of the generator body run at each `next()` call and what each `yield` evaluates to.
