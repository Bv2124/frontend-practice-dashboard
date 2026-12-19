// A fake network call. It resolves after 500 ms, and fails when the email contains "fail".
export function sendMessage(values) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (values.email.toLowerCase().includes("fail")) {
        reject(new Error("Server said no. Try another email."));
      } else {
        resolve({ ok: true });
      }
    }, 500);
  });
}
