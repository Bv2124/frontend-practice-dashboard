/**
 * Fake API for the "cancel request on unmount" scenario. No network, only timers.
 * You do not need to edit this file.
 *
 * - fetchProfile(id, { signal }) resolves after 1200 ms. It understands an AbortSignal:
 *   when the signal aborts, the timer is cleared and the promise rejects with an AbortError.
 * - subscribeToLog(listener) lets the UI show what the "network" is doing.
 */
const PROFILES = {
  1: { id: 1, name: "Asha Rao", role: "Frontend engineer" },
  2: { id: 2, name: "Ben Carter", role: "Designer" },
  3: { id: 3, name: "Chen Li", role: "Product manager" },
};

const DELAY_MS = 1200;
const listeners = new Set();
const lines = [];
let inFlight = 0;

function emit(message) {
  if (message) lines.push(message);
  const snapshot = { lines: lines.slice(-8), inFlight };
  listeners.forEach((listener) => listener(snapshot));
}

export function subscribeToLog(listener) {
  listeners.add(listener);
  listener({ lines: lines.slice(-8), inFlight });
  return () => listeners.delete(listener);
}

export function fetchProfile(id, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal && signal.aborted) {
      reject(new DOMException("The request was aborted", "AbortError"));
      return;
    }
    inFlight++;
    emit(`-> GET /profiles/${id} started`);

    const timer = setTimeout(() => {
      signal && signal.removeEventListener("abort", onAbort);
      inFlight--;
      emit(`<- GET /profiles/${id} finished`);
      const profile = PROFILES[id];
      if (profile) resolve({ ...profile });
      else reject(new Error(`Profile ${id} not found`));
    }, DELAY_MS);

    function onAbort() {
      clearTimeout(timer);
      inFlight--;
      emit(`xx GET /profiles/${id} aborted`);
      reject(new DOMException("The request was aborted", "AbortError"));
    }
    signal && signal.addEventListener("abort", onAbort, { once: true });
  });
}
