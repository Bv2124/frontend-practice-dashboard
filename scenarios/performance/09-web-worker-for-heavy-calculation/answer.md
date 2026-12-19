# Web Worker for heavy calculation

**A Web Worker runs JavaScript on a separate background thread**, so heavy computation does not block the main thread that handles rendering and user input. Threads talk to each other only by sending messages.

## Analogy
A **restaurant with one waiter** who also has to cook a 10 minute dish: nobody gets served meanwhile. Hire a **cook in the kitchen** (the worker): the waiter keeps taking orders and just passes notes through the kitchen hatch (`postMessage`).

## Key points
- The browser main thread does JS, style, layout and paint. A task longer than ~50 ms is a **long task** and hurts **INP** (the page feels frozen).
- A worker has its own global scope (`self`), event loop and memory. It has **no DOM, no `window`, no access to your variables**. It does have `fetch`, timers, IndexedDB, `crypto`, `importScripts`.
- Communication: `worker.postMessage(data)` and `onmessage`. Data is **copied** with the structured clone algorithm.
  - Large `ArrayBuffer`s can be **transferred** (zero copy): `postMessage(buf, [buf])`.
  - `SharedArrayBuffer` shares memory (needs cross origin isolation headers).
- Create a worker:
  - Bundlers: `new Worker(new URL("./worker.js", import.meta.url), { type: "module" })`.
  - No file: from a **Blob URL** (as in this solution).
  - Libraries such as **Comlink** make the calls look like normal async functions.
- Lifecycle: call `terminate()` when finished (or `self.close()` inside). A running worker uses memory and a thread.
- A worker can be cancelled instantly with `terminate()`. A long function on the main thread cannot be cancelled.
- Errors in a worker arrive on `worker.onerror`, not in your `try/catch`.
- Good uses: parsing big JSON or CSV, image processing, search indexing, encryption, diffing, syntax highlighting.
- Not a fix for: slow rendering (use memoisation, virtualisation), many tiny tasks (message overhead), or work that belongs on the server.
- Alternatives: split the work into chunks with `setTimeout`, `requestIdleCallback` or `scheduler.postTask` (still on the main thread, but it yields).

## What to say in the interview
"A heavy loop on the main thread blocks rendering and input, so the UI freezes. I move the pure computation to a Web Worker: I send the input with `postMessage`, the worker computes, and posts the result back, so the main thread keeps painting. The worker has no DOM access and data is copied between threads (transferables for big buffers). I handle `onerror`, support cancel with `terminate()`, and always terminate when finished. In a Vite project I would use `new Worker(new URL(...), { type: 'module' })`, or Comlink for a nicer API."

## Common mistakes
- Referencing outer variables or the DOM inside the worker function (it is a different world).
- Forgetting `terminate()`, leaking a thread per click.
- Sending huge objects back and forth on every keystroke (copy cost can exceed the saved time).
- Expecting `try/catch` around `postMessage` to catch worker errors.
- Using a worker for work that is not CPU bound (a network request does not block the main thread).
- Not showing a busy state and not disabling the button, so jobs pile up.

## Common follow-up questions
- What is the difference between a Web Worker, a Service Worker and a Worklet?
- What are transferable objects and why do they matter for big data?
- How would you run a pool of workers for many jobs?
- How would you show progress from a worker (send progress messages)?
