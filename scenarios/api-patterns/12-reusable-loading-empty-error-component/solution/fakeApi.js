/**
 * A tiny fake backend. You do NOT need to edit this file.
 *
 *   apiConfig.mode = "ok"     -> lists come back with data
 *   apiConfig.mode = "empty"  -> lists come back empty
 *   apiConfig.mode = "error"  -> every call rejects
 *
 * The app has a "Simulate" dropdown that changes `apiConfig.mode` for you.
 */
export const apiConfig = { mode: "ok" };

const DELAY_MS = 600;

// Resolves with `value` after DELAY_MS, or rejects when the mode is "error".
function respond(value, failMessage) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiConfig.mode === "error") reject(new Error(failMessage));
      else resolve(apiConfig.mode === "empty" ? [] : value);
    }, DELAY_MS);
  });
}

// GET /members -> [{ id, name, role }]
export function fetchMembers() {
  return respond(
    [
      { id: 1, name: "Asha Rao", role: "Frontend" },
      { id: 2, name: "Ben Ortiz", role: "Design" },
      { id: 3, name: "Chen Wu", role: "Backend" },
    ],
    "Could not load team members (server error 500)"
  );
}

// GET /projects -> [{ id, name, status }]
export function fetchProjects() {
  return respond(
    [
      { id: 1, name: "Checkout redesign", status: "In progress" },
      { id: 2, name: "Design system", status: "Planned" },
    ],
    "Could not load projects (network error)"
  );
}
