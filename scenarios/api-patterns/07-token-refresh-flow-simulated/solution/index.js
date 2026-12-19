/**
 * WHAT:  createApiClient(): on a 401 it refreshes the access token ONCE, then replays the
 *        failed request. Many parallel 401s share a single refresh call (single flight).
 * WHY:   "How do you handle an expired token?" is a favourite question. The hard part is not
 *        the refresh, it is concurrency: five requests fail together, and refresh tokens
 *        are rotated, so a second refresh call with the old token would log the user out.
 * HOW:
 *   1. Keep { accessToken, refreshToken } in a small token store.
 *   2. send() attaches the access token. A 401 means "expired or invalid".
 *   3. refreshTokens() stores ONE shared promise while a refresh runs (single flight).
 *   4. After a successful refresh, replay the original request exactly once.
 *   5. If the refresh fails, clear the tokens and call onLogout().
 * EDGE CASES: parallel 401s, rotated refresh tokens, refresh token expired, replay still 401
 *             (no infinite loop), non-401 errors (never refresh), logout while others wait.
 * COMPLEXITY: one refresh call per expiry, however many requests failed.
 */
const assert = require("node:assert");

const tick = () => new Promise((resolve) => setTimeout(resolve, 1)); // pretend network time

// ---------- Fake auth server (do not edit in the starter) ----------
// Access tokens can "expire". Refresh tokens are ROTATED: each refresh invalidates the old one.
function createFakeServer() {
  let counter = 0;
  let validAccess = null;
  let validRefresh = null;
  const stats = { requests: 0, refreshCalls: 0 };
  const server = {
    stats,
    rejectAllTokens: false, // simulates a server that always says 401
    login() {
      counter++;
      validAccess = "access-" + counter;
      validRefresh = "refresh-" + counter;
      return { accessToken: validAccess, refreshToken: validRefresh };
    },
    expireAccessToken() {
      validAccess = null;
    },
    revokeRefreshToken() {
      validRefresh = null;
    },
    async request(path, accessToken) {
      stats.requests++;
      await tick();
      if (server.rejectAllTokens || !accessToken || accessToken !== validAccess) {
        return { status: 401, body: { message: "token expired" } };
      }
      if (path === "/missing") return { status: 404, body: { message: "not found" } };
      return { status: 200, body: { path, user: "asha" } };
    },
    async refresh(refreshToken) {
      stats.refreshCalls++;
      await tick();
      if (!validRefresh || refreshToken !== validRefresh) {
        return { status: 401, body: { message: "refresh token invalid" } };
      }
      counter++;
      validAccess = "access-" + counter;
      validRefresh = "refresh-" + counter;
      return { status: 200, body: { accessToken: validAccess, refreshToken: validRefresh } };
    },
  };
  return server;
}

// ---------- The client you write ----------
function createApiClient({ server, tokens, onLogout = () => {} }) {
  // STEP 1: the shared promise. While it is not null, a refresh is running.
  // Analogy: one person goes to renew the office key card and everyone waits for them.
  let refreshPromise = null;

  // STEP 2: one raw call with the current access token.
  function send(path) {
    return server.request(path, tokens.accessToken);
  }

  // STEP 3: single flight refresh. Returns true when new tokens are stored.
  function refreshTokens() {
    if (!refreshPromise) {
      refreshPromise = (async () => {
        const res = await server.refresh(tokens.refreshToken);
        if (res.status !== 200) {
          // The refresh token itself is dead: the user must sign in again.
          tokens.accessToken = null;
          tokens.refreshToken = null;
          onLogout();
          return false;
        }
        tokens.accessToken = res.body.accessToken;
        tokens.refreshToken = res.body.refreshToken; // rotated token: ALWAYS store the new one
        return true;
      })().finally(() => {
        // COMMON MISTAKE: forgetting to reset it. The next expiry would reuse a finished promise.
        refreshPromise = null;
      });
    }
    return refreshPromise;
  }

  // STEP 4: the public call. Try, refresh on 401, replay once.
  async function api(path) {
    let res = await send(path);

    // Only 401 means "token problem". A 404 or 500 must never trigger a refresh.
    if (res.status === 401 && tokens.refreshToken) {
      const refreshed = await refreshTokens();
      if (refreshed) {
        // INTERVIEW TIP: replay ONCE. If it is still 401, give up instead of looping forever.
        res = await send(path);
      }
    }

    if (res.status >= 400) {
      const error = new Error("HTTP " + res.status + ": " + res.body.message);
      error.status = res.status;
      throw error;
    }
    return res.body;
  }

  return { api };
}

// STEP 5: checks. The script throws when something is wrong.
async function main() {
  // 1. Happy path: a valid token never touches the refresh endpoint.
  let server = createFakeServer();
  let tokens = server.login();
  let client = createApiClient({ server, tokens });
  assert.deepStrictEqual(await client.api("/profile"), { path: "/profile", user: "asha" });
  assert.strictEqual(server.stats.refreshCalls, 0);
  console.log("1. valid token: refresh calls", server.stats.refreshCalls);

  // 2. Expired token: refresh once and replay. The caller never sees the 401.
  server.expireAccessToken();
  const before = server.stats.requests;
  assert.deepStrictEqual(await client.api("/profile"), { path: "/profile", user: "asha" });
  assert.strictEqual(server.stats.refreshCalls, 1);
  assert.strictEqual(server.stats.requests - before, 2); // the failed call + the replay
  assert.strictEqual(tokens.refreshToken, "refresh-2"); // rotated token was stored
  console.log("2. expired token: refreshed once, replayed, new refresh token", tokens.refreshToken);

  // 3. Three parallel calls fail together: still ONE refresh (single flight).
  server.expireAccessToken();
  server.stats.refreshCalls = 0;
  const results = await Promise.all([client.api("/a"), client.api("/b"), client.api("/c")]);
  assert.deepStrictEqual(results.map((r) => r.path), ["/a", "/b", "/c"]);
  assert.strictEqual(server.stats.refreshCalls, 1);
  console.log("3. three parallel 401s: refresh calls", server.stats.refreshCalls);

  // 4. A later expiry works again (the shared promise was reset).
  server.expireAccessToken();
  await client.api("/again");
  assert.strictEqual(server.stats.refreshCalls, 2);
  console.log("4. second expiry refreshed again: total refresh calls", server.stats.refreshCalls);

  // 5. Refresh token revoked: everybody fails, logout runs once, tokens are cleared.
  let logouts = 0;
  server = createFakeServer();
  tokens = server.login();
  client = createApiClient({ server, tokens, onLogout: () => logouts++ });
  server.expireAccessToken();
  server.revokeRefreshToken();
  const settled = await Promise.allSettled([client.api("/a"), client.api("/b")]);
  assert.ok(settled.every((s) => s.status === "rejected" && s.reason.status === 401));
  assert.strictEqual(logouts, 1);
  assert.strictEqual(tokens.accessToken, null);
  assert.strictEqual(server.stats.refreshCalls, 1);
  console.log("5. refresh token revoked: both rejected, logout calls", logouts);

  // 6. Replay that is still 401 does not loop forever.
  server = createFakeServer();
  tokens = server.login();
  client = createApiClient({ server, tokens });
  server.rejectAllTokens = true;
  await assert.rejects(client.api("/x"), { status: 401 });
  assert.strictEqual(server.stats.refreshCalls, 1);
  assert.strictEqual(server.stats.requests, 2); // first try + ONE replay
  console.log("6. still 401 after refresh: gave up after", server.stats.requests, "requests");

  // 7. A 404 is not a token problem: no refresh.
  server = createFakeServer();
  tokens = server.login();
  client = createApiClient({ server, tokens });
  await assert.rejects(client.api("/missing"), { status: 404 });
  assert.strictEqual(server.stats.refreshCalls, 0);
  console.log("7. 404 does not refresh: refresh calls", server.stats.refreshCalls);
}

main().catch((err) => {
  console.error("FAILED:", err.message);
  process.exitCode = 1;
});
