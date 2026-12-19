/**
 * WHAT:  A tiny fake backend. `fakeFetch<T>(url)` resolves with canned JSON after a delay.
 * WHY:   Keeps the exercise offline and deterministic.
 * HOW:   Look the URL up in a table; reject for unknown or broken URLs.
 */

export interface User {
  id: number;
  name: string;
}

export interface Post {
  id: number;
  title: string;
}

// The "database": URL -> JSON body. `unknown` because the table is untyped data.
const DATA: Record<string, unknown> = {
  "/api/users": [
    { id: 1, name: "Asha" },
    { id: 2, name: "Ben" },
  ] satisfies User[],
  "/api/posts": [
    { id: 10, title: "Hello generics" },
    { id: 11, title: "Narrowing 101" },
  ] satisfies Post[],
};

// INTERVIEW TIP: this cast is exactly what `response.json() as Promise<T>` does in real code.
// The compiler trusts us. Nothing checks that the JSON really has the shape T.
export function fakeFetch<T>(url: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    setTimeout(() => {
      if (url in DATA) {
        resolve(DATA[url] as T);
      } else {
        reject(new Error(`404 Not Found: ${url}`));
      }
    }, 300);
  });
}
