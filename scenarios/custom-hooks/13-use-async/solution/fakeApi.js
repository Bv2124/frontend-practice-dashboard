// A tiny fake backend. No network: it only uses timers, so it is deterministic.
// `shouldFail = true` makes a call reject, so you can test the error state.

const USERS = {
  1: { id: 1, name: "Ada Lovelace", role: "Mathematician" },
  2: { id: 2, name: "Grace Hopper", role: "Compiler pioneer" },
  3: { id: 3, name: "Alan Turing", role: "Computer scientist" },
};

// User 1 is deliberately the SLOW one (900 ms), the others take 250 ms.
// Click user 1 and then user 2 quickly: the slow response for 1 arrives last.
export function fetchUser(id, shouldFail = false) {
  const delay = id === 1 ? 900 : 250;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`Server error while loading user ${id}`));
      } else {
        resolve(USERS[id]);
      }
    }, delay);
  });
}

export function saveProfile(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Could not save. Please try again."));
      } else {
        resolve({ savedAt: new Date().toLocaleTimeString() });
      }
    }, 700);
  });
}
