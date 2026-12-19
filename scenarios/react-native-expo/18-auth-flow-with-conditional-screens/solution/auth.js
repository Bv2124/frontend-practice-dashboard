/**
 * Fake auth backend for the exercise (the same file is used in starter and solution).
 * Resolves `{ token, email }` after a short delay for the password "secret".
 * Set `authConfig.fail = true` to make every call reject (the "error switch").
 */
export const authConfig = { fail: false, delay: 30 };

export function signIn(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (authConfig.fail || password !== "secret") reject(new Error("Invalid credentials"));
      else resolve({ token: `token-for-${email}`, email });
    }, authConfig.delay);
  });
}
