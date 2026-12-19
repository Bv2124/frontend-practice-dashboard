/**
 * WHAT:  A prime counter that can run on the main thread (freezes the UI) or in a
 *        Web Worker (UI stays smooth), with cancel and error handling.
 * WHY:   "How do you handle a CPU heavy task in the browser?" Interviewers want
 *        to hear: move it off the main thread with a Web Worker.
 * HOW:
 *   1. Write the heavy job as a standalone function (no outside variables).
 *   2. Turn its source text into a Blob URL and start a Worker from it.
 *   3. Send the input with postMessage, receive the answer in onmessage.
 *   4. Handle onerror, and terminate() the worker when done or cancelled.
 * EDGE CASES: user clicks Run twice, cancel while running, worker throws, the
 *             worker cannot touch the DOM, data is COPIED between threads.
 */

// Elements
const limitInput = document.getElementById("limit");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const runMainBtn = document.getElementById("run-main");
const runWorkerBtn = document.getElementById("run-worker");
const cancelBtn = document.getElementById("cancel");

// The heavy job: count primes below `limit` with naive trial division.
// INTERVIEW TIP: it must be SELF CONTAINED. A worker is a separate world with its
// own memory, so it cannot see variables, the DOM or `window` from this file.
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

// Disable buttons while a job runs, so the user cannot start two at once.
function setBusy(isBusy, message) {
  statusEl.textContent = message;
  runMainBtn.disabled = isBusy;
  runWorkerBtn.disabled = isBusy;
}

// Version 1: the main thread. Same code, same answer, but the spinner FREEZES.
// Analogy: the only cashier in a shop stops serving everybody to count the stock.
async function runOnMainThread() {
  const limit = Number(limitInput.value);
  setBusy(true, "Working on the main thread (watch the spinner freeze)...");
  await nextPaint();
  const started = performance.now();
  const count = countPrimes(limit);
  show(`${count} primes below ${limit} (${Math.round(performance.now() - started)} ms, main thread)`);
  console.log("1. main thread result:", count);
  setBusy(false, "Idle");
}

// STEP 1: keep a handle on the running worker so Cancel can stop it.
let activeWorker = null;

// STEP 2: create a worker without a separate file. The source text is built from
// the real function, so there is a single copy of the algorithm.
// In a bundler project (Vite, Webpack) you would write
//   new Worker(new URL("./worker.js", import.meta.url), { type: "module" })
function createPrimeWorker() {
  const source = `
    const countPrimes = ${countPrimes.toString()};
    self.onmessage = (event) => {
      self.postMessage({ count: countPrimes(event.data.limit) });
    };
  `;
  const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
  const worker = new Worker(url);
  // The Blob URL is not needed once the worker has started (free the memory).
  URL.revokeObjectURL(url);
  return worker;
}

// Version 2: a Web Worker. A second thread does the work, the main thread stays free.
function runInWorker() {
  const limit = Number(limitInput.value);
  setBusy(true, "Working in a Web Worker (the spinner keeps spinning)...");
  cancelBtn.disabled = false;
  const started = performance.now();

  const worker = createPrimeWorker();
  activeWorker = worker;

  // STEP 3: finish. Always terminate: an idle worker still holds a thread and memory.
  // COMMON MISTAKE: forgetting terminate() leaks one worker per click.
  function finish(message) {
    worker.terminate();
    activeWorker = null;
    cancelBtn.disabled = true;
    show(message);
    setBusy(false, "Idle");
  }

  // STEP 4: the answer comes back as a message. Data is COPIED (structured clone).
  worker.onmessage = (event) => {
    const ms = Math.round(performance.now() - started);
    console.log("2. worker result:", event.data.count);
    finish(`${event.data.count} primes below ${limit} (${ms} ms, Web Worker)`);
  };

  // STEP 5: errors inside the worker do not throw here. They arrive as an event.
  worker.onerror = (event) => {
    finish(`Worker failed: ${event.message}`);
  };

  // STEP 6: start the job.
  worker.postMessage({ limit });
}

// Cancel is only possible with a worker: terminate() kills it instantly.
// A job on the main thread cannot be cancelled, it owns the whole page.
function cancel() {
  if (!activeWorker) return;
  activeWorker.terminate();
  activeWorker = null;
  cancelBtn.disabled = true;
  show("Cancelled");
  setBusy(false, "Idle");
  console.log("3. worker cancelled");
}

runMainBtn.addEventListener("click", runOnMainThread);
runWorkerBtn.addEventListener("click", runInWorker);
cancelBtn.addEventListener("click", cancel);
