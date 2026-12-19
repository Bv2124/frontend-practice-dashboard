import { useSyncExternalStore } from "react";

// A fake backend: an in-memory array and timers. No real network.
let posts = [
  { id: 1, title: "Why cache server state?", body: "Fewer requests, faster screens." },
  { id: 2, title: "Tags explained", body: "Queries provide tags, mutations invalidate them." },
  { id: 3, title: "isLoading vs isFetching", body: "First load versus any request." },
];
let nextId = 4;

// Every call counts as a "network call" so the UI can show the cache working.
let networkCalls = 0;
const listeners = new Set();
function track() {
  networkCalls += 1;
  listeners.forEach((listener) => listener());
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPosts() {
  track();
  await sleep(500);
  return posts.map((p) => ({ ...p }));
}

export async function fetchPost(id) {
  track();
  await sleep(300);
  const post = posts.find((p) => p.id === id);
  if (!post) throw new Error(`Post ${id} not found`);
  return { ...post };
}

export async function createPost(title) {
  track();
  await sleep(300);
  if (!title.trim()) throw new Error("Title is required");
  const post = { id: nextId++, title: title.trim(), body: "Created in this session." };
  posts = [...posts, post];
  return { ...post };
}

// Subscribe the UI to the counter with useSyncExternalStore (the right tool for external data).
export function useNetworkCalls() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => networkCalls
  );
}
