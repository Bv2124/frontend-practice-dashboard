// Fake async "server". Only setTimeout, no network.
const USERS = {
  1: { id: 1, name: "Ada Lovelace", role: "Mathematician" },
  2: { id: 2, name: "Grace Hopper", role: "Rear Admiral" },
  3: { id: 3, name: "Alan Turing", role: "Computer Scientist" },
};

// Cache: the SAME promise is returned for the same id, which is what use() needs.
const cache = new Map();
export function getUser(id) {
  if (!cache.has(id)) {
    cache.set(
      id,
      new Promise((resolve) => setTimeout(() => resolve(USERS[id]), 700))
    );
  }
  return cache.get(id);
}

// Saving a comment takes 800 ms. Text containing "fail" is rejected.
let nextId = 1;
export function saveComment(text) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (text.toLowerCase().includes("fail")) reject(new Error("Server rejected the comment"));
      else resolve({ id: nextId++, text });
    }, 800);
  });
}
