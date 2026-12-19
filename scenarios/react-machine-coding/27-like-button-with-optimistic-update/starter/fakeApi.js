// A tiny fake backend. It lives in memory, answers after 700 ms and works offline.
// You do NOT need to edit this file.

const DELAY = 700;
let shouldFail = false;

// Flip this from the UI to test the rollback path.
export function setShouldFail(value) {
  shouldFail = value;
}

// What the "server" currently knows.
const server = {
  1: { liked: false, likes: 12 },
  2: { liked: true, likes: 41 },
  3: { liked: false, likes: 0 },
};

// What the page shows on first render.
export const INITIAL_POSTS = [
  { id: 1, title: "Why optimistic UI feels fast", ...server[1] },
  { id: 2, title: "Ten tips for readable React", ...server[2] },
  { id: 3, title: "My first machine coding round", ...server[3] },
];

// Sets the liked flag on the server. Resolves with the new truth, or rejects on "network error".
export function toggleLike(postId, liked) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Network error"));
        return;
      }
      const post = server[postId];
      if (post.liked !== liked) {
        post.liked = liked;
        post.likes += liked ? 1 : -1;
      }
      resolve({ liked: post.liked, likes: post.likes });
    }, DELAY);
  });
}
