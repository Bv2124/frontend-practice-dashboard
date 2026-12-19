// Implement createApiClient, then run the file and read the labelled output.
// Scenario: the access token expires. On a 401 refresh it ONCE, then replay the request.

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
  // TODO: keep a shared `refreshPromise` (null when no refresh is running).

  function send(path) {
    return server.request(path, tokens.accessToken);
  }

  // TODO: refreshTokens(): if no refresh is running, start one:
  //   const res = await server.refresh(tokens.refreshToken)
  //   status 200 -> store BOTH new tokens, resolve true
  //   otherwise  -> clear the tokens, call onLogout(), resolve false
  // Hint: reset refreshPromise in .finally so the next expiry can refresh again.
  function refreshTokens() {
    return Promise.resolve(false);
  }

  async function api(path) {
    const res = await send(path);
    // TODO: on 401 (and when a refresh token exists) await refreshTokens() and replay send(path) ONCE.
    if (res.status >= 400) {
      const error = new Error("HTTP " + res.status + ": " + res.body.message);
      error.status = res.status;
      throw error;
    }
    return res.body;
  }

  return { api };
}

async function main() {
  const server = createFakeServer();
  const tokens = server.login();
  const client = createApiClient({ server, tokens });

  console.log("1. valid token:", JSON.stringify(await client.api("/profile")));

  server.expireAccessToken();
  try {
    const data = await client.api("/profile");
    console.log("2. after expiry:", JSON.stringify(data), "refresh calls:", server.stats.refreshCalls, "(target: 1)");
  } catch (err) {
    console.log("2. after expiry rejected:", err.message, "(target: refreshed and replayed)");
  }

  server.expireAccessToken();
  server.stats.refreshCalls = 0;
  const results = await Promise.allSettled([client.api("/a"), client.api("/b"), client.api("/c")]);
  console.log("3. parallel:", results.map((r) => r.status).join(","), "refresh calls:", server.stats.refreshCalls, "(target: 1)");
}
main();
