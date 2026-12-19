/**
 * WHAT:  Traces the control flow of a generator with yield, next(value) and return.
 * WHY:   Tests understanding of lazy execution and two-way communication.
 * HOW:
 *   1. gen() creates an iterator and runs NOTHING.
 *   2. Each next() runs the body until the next yield.
 *   3. The argument of next(v) becomes the value of the paused yield.
 * EDGE CASES: first next() argument ignored, return value skipped by for...of.
 */

// STEP 1: define a generator with two yields and a return.
function* gen() {
  console.log("A. start");
  const x = yield 1;
  console.log("B. got", x);
  const y = yield x * 2;
  console.log("C. got", y);
  return "done";
}

// STEP 2: calling gen() runs nothing. The iterator is created paused.
const it = gen();
console.log("1. created, nothing ran yet");

// STEP 3: first next(). Runs "A. start" and pauses at `yield 1`.
// The argument is ignored: no yield is waiting for it yet.
console.log("2.", it.next("ignored"));

// STEP 4: next(10) resumes; `yield 1` evaluates to 10, so x = 10.
// It pauses again at `yield x * 2`, which yields 20.
console.log("3.", it.next(10));

// STEP 5: next(5) makes y = 5, prints C, hits `return`.
// INTERVIEW TIP: return gives done: true together with the return value.
console.log("4.", it.next(5));

// STEP 6: a finished generator just keeps returning done.
console.log("5.", it.next());

// STEP 7: for...of and spread ignore the return value (3).
function* three() {
  yield 1;
  yield 2;
  return 3;
}
// COMMON MISTAKE: expecting [1, 2, 3].
console.log("6.", [...three()]);

// STEP 8: lazy infinite sequence. Only the values we ask for are created.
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

// STEP 9: yield* delegates to another iterable.
function* letters() {
  yield "a";
  yield* ["b", "c"];
  yield "d";
}
console.log("8.", Array.from(letters()));
