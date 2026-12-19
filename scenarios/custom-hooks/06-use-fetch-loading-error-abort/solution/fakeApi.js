/**
 * A tiny fake backend so the demo works offline and deterministically.
 * Behaves like fetch(url, { signal }).then(r => r.json()):
 *   - resolves with parsed data after apiSettings.delay ms
 *   - rejects with an AbortError when the signal is aborted
 *   - rejects with an Error when apiSettings.fail is true
 * You do not need to edit this file.
 */
export const apiSettings = { delay: 700, fail: false };

const USERS = [
  { id: 1, name: "Ada Lovelace", role: "Mathematician" },
  { id: 2, name: "Alan Turing", role: "Computer scientist" },
  { id: 3, name: "Grace Hopper", role: "Rear admiral" },
];

function abortError() {
  const error = new Error("The request was aborted");
  error.name = "AbortError";
  return error;
}

function route(url) {
  if (url === "/api/users") return USERS;
  const match = /^\/api\/users\/(\d+)$/.exec(url);
  if (match) {
    const user = USERS.find((u) => u.id === Number(match[1]));
    if (user) return user;
  }
  throw new Error("404 Not found: " + url);
}

export function fakeFetch(url, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal && signal.aborted) {
      reject(abortError());
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(abortError());
    };
    const timer = setTimeout(() => {
      if (signal) signal.removeEventListener("abort", onAbort);
      if (apiSettings.fail) {
        reject(new Error("500 Server error"));
        return;
      }
      try {
        resolve(route(url));
      } catch (error) {
        reject(error);
      }
    }, apiSettings.delay);
    if (signal) signal.addEventListener("abort", onAbort);
  });
}
