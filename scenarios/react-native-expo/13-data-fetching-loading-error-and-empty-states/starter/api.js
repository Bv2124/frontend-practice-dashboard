/**
 * Fake API for the exercise (the same file is used in starter and solution).
 * Pretends to be a network call: resolves after a short delay.
 * Set `apiConfig.fail = true` to make every call reject (the "error switch").
 */
export const apiConfig = { fail: false, delay: 30 };

const DATA = {
  react: [
    { id: 1, title: "Hooks in depth" },
    { id: 2, title: "Keys and lists" },
  ],
  expo: [{ id: 3, title: "Expo Router basics" }],
  empty: [],
};

export function fetchArticles(topic) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiConfig.fail) reject(new Error("Network request failed"));
      else resolve(DATA[topic] ?? []);
    }, apiConfig.delay);
  });
}
