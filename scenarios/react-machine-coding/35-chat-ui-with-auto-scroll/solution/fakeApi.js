// A fake chat backend. No network: just a timer and an error switch.
let shouldFail = false;

// The demo checkbox calls this. When true, every sendMessage call rejects.
export function setShouldFail(value) {
  shouldFail = value;
}

const REPLIES = [
  "Sounds good!",
  "Can you tell me more?",
  "Interesting. I will look into it.",
  "Thanks for the update.",
  "Got it, noted.",
];
let replyIndex = 0;

// Resolves with the bot reply after ~800 ms, or rejects when shouldFail is on.
export function sendMessage(text) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Network error"));
        return;
      }
      const reply = REPLIES[replyIndex++ % REPLIES.length];
      resolve({ text: `${reply} (you said "${text}")` });
    }, 800);
  });
}
