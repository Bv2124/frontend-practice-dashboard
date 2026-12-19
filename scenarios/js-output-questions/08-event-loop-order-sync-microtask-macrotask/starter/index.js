// TODO: write your prediction first. Add it here as comments, then press Run.
// Prediction:

console.log("1. script start");

setTimeout(() => {
  console.log("2. timeout 0 (macrotask)");
  Promise.resolve().then(() => console.log("3. microtask inside timeout"));
}, 0);

setTimeout(() => console.log("4. timeout 10 ms"), 10);

Promise.resolve().then(() => {
  console.log("5. promise then");
  queueMicrotask(() => console.log("6. microtask queued from a microtask"));
});

queueMicrotask(() => console.log("7. queueMicrotask"));

console.log("8. script end");
