// Elements
const limitInput = document.getElementById("limit");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const runMainBtn = document.getElementById("run-main");
const runWorkerBtn = document.getElementById("run-worker");
const cancelBtn = document.getElementById("cancel");

// The heavy job: count primes below `limit` with naive trial division.
// It is CPU bound (no network), so it blocks whatever thread runs it.
// It uses nothing from outside, so it can also be copied into a worker.
function countPrimes(limit) {
  let count = 0;
  for (let n = 2; n < limit; n++) {
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) count++;
  }
  return count;
}

// Lets the browser paint "Working..." before we block the thread.
const nextPaint = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));

function show(message) {
  resultEl.textContent = message;
}

// Works, but FREEZES the spinner while it runs.
async function runOnMainThread() {
  const limit = Number(limitInput.value);
  statusEl.textContent = "Working on the main thread...";
  await nextPaint();
  const started = performance.now();
  const count = countPrimes(limit);
  show(`${count} primes below ${limit} (${Math.round(performance.now() - started)} ms, main thread)`);
  statusEl.textContent = "Idle";
}

// TODO: run countPrimes inside a Web Worker so the spinner keeps spinning.
// Hint 1: build the worker from a Blob so it needs no extra file:
//   const source = `const countPrimes = ${countPrimes.toString()};
//                   self.onmessage = (e) => self.postMessage(countPrimes(e.data.limit));`;
//   const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
//   const worker = new Worker(url);
// Hint 2: worker.postMessage({ limit }) to start, worker.onmessage to receive the result.
// Hint 3: terminate() the worker when you are done or when the user cancels.
async function runInWorker() {
  show("Worker version not written yet");
}

runMainBtn.addEventListener("click", runOnMainThread);
runWorkerBtn.addEventListener("click", runInWorker);
// TODO: wire the Cancel button to terminate the running worker.
