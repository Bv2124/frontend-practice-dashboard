/**
 * A fake auth server. You do NOT need to edit this file.
 *
 *   login({ email, password })  -> resolves { token, user } after 500 ms
 *   wrong credentials           -> rejects with "Invalid email or password"
 *   authConfig.serverDown=true  -> rejects with "Network error, please try again"
 *
 * The app has a "Simulate server down" checkbox that flips `authConfig.serverDown`.
 */
export const authConfig = { serverDown: false };

const DELAY_MS = 500;
const DEMO_USER = { email: "demo@example.com", password: "password123", name: "Demo User" };

export function login({ email, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (authConfig.serverDown) {
        reject(new Error("Network error, please try again"));
      } else if (email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_USER.password) {
        resolve({ token: "fake-jwt-token", user: { name: DEMO_USER.name, email: DEMO_USER.email } });
      } else {
        reject(new Error("Invalid email or password"));
      }
    }, DELAY_MS);
  });
}
