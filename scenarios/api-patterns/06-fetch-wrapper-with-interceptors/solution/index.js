/**
 * WHAT:  createHttpClient(): a tiny fetch wrapper (like a mini axios) with a base URL,
 *        JSON handling, request / response interceptors and one normalised error type.
 * WHY:   Every real app wraps fetch once: auth headers, logging, error handling and
 *        retries live in ONE place. Interviewers ask this to see if you can design a
 *        small reusable API and chain async steps correctly.
 * HOW:
 *   1. An interceptor manager stores handlers: use(onFulfilled, onRejected) / eject(id).
 *   2. request() builds a config object, then builds a promise chain:
 *      request interceptors -> dispatch (real fetch) -> response interceptors.
 *   3. dispatch() sends the request, parses the body and throws HttpError for non 2xx.
 *   4. The last step returns only `response.data`, so callers get plain data.
 * EDGE CASES: non 2xx (fetch does NOT reject for 404/500), empty body (204), network
 *             failure, interceptor that recovers from an error, ejecting an interceptor,
 *             query params, object body vs string body.
 * COMPLEXITY: O(number of interceptors) per request.
 */
const assert = require("node:assert");

// STEP 1: one error type for everything that goes wrong, so callers write ONE catch.
// Analogy: every failure arrives in the same labelled envelope.
class HttpError extends Error {
  constructor(message, { status = 0, data = null, url = "" } = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status; // 0 means "no response at all" (network failure)
    this.data = data;
    this.url = url;
  }
}

// STEP 2: the interceptor manager. It is just a list with add and remove.
function createInterceptorManager() {
  const handlers = [];
  return {
    use(fulfilled, rejected) {
      handlers.push({ fulfilled, rejected });
      return handlers.length - 1; // the id is the position, used by eject
    },
    eject(id) {
      handlers[id] = null; // keep positions stable, so other ids stay valid
    },
    forEach(callback) {
      handlers.forEach((handler) => handler && callback(handler));
    },
  };
}

// Joins base URL, path and query params: ("https://api.test", "/users", {page: 2}) -> ".../users?page=2".
function buildUrl(baseUrl, path, params) {
  const url = baseUrl.replace(/\/+$/, "") + "/" + path.replace(/^\/+/, "");
  const query = new URLSearchParams(params || {}).toString();
  return query ? url + "?" + query : url;
}

function createHttpClient({ baseUrl = "", headers: defaultHeaders = {}, fetchImpl = fetch } = {}) {
  const interceptors = {
    request: createInterceptorManager(),
    response: createInterceptorManager(),
  };

  // STEP 3: dispatch = the only place that talks to fetch.
  async function dispatch(config) {
    let res;
    try {
      res = await fetchImpl(config.url, {
        method: config.method,
        headers: config.headers,
        body: config.body,
      });
    } catch (cause) {
      // fetch only rejects when no response came back (offline, DNS, CORS...).
      throw new HttpError("Network error: " + cause.message, { url: config.url });
    }

    // Read the body once as text. An empty body (204) must not crash JSON.parse.
    const text = await res.text();
    const isJson = (res.headers.get("content-type") || "").includes("application/json");
    const data = isJson && text ? JSON.parse(text) : text || null;
    const response = { status: res.status, ok: res.ok, data, headers: res.headers, config };

    // COMMON MISTAKE: assuming fetch rejects on 404 or 500. It does NOT. Check res.ok.
    if (!res.ok) {
      throw new HttpError("HTTP " + res.status, { status: res.status, data, url: config.url });
    }
    return response;
  }

  // STEP 4: build the promise chain. Each interceptor is one .then(...) link.
  function request(method, path, options = {}) {
    const headers = { ...defaultHeaders, ...options.headers };
    let body = options.body;
    // Objects are sent as JSON. Strings are sent as they are.
    if (body !== undefined && typeof body !== "string") {
      body = JSON.stringify(body);
      headers["Content-Type"] = headers["Content-Type"] || "application/json";
    }
    const config = { method, url: buildUrl(baseUrl, path, options.params), headers, body };

    let chain = Promise.resolve(config);

    // Request interceptors run in the order they were added.
    interceptors.request.forEach(({ fulfilled, rejected }) => {
      chain = chain.then(fulfilled, rejected);
    });

    chain = chain.then(dispatch);

    // Response interceptors run in the order they were added.
    // INTERVIEW TIP: the second argument of .then is the error handler. If it returns a
    // value instead of throwing, the chain RECOVERS. That is how "fallback on 404" works.
    interceptors.response.forEach(({ fulfilled, rejected }) => {
      chain = chain.then(fulfilled, rejected);
    });

    // Callers get plain data, not the whole response object.
    return chain.then((response) => response.data);
  }

  return {
    interceptors,
    get: (path, options) => request("GET", path, options),
    post: (path, body, options) => request("POST", path, { ...options, body }),
    put: (path, body, options) => request("PUT", path, { ...options, body }),
    delete: (path, options) => request("DELETE", path, options),
  };
}

// ---------- Demo: a fake fetch that records what it receives ----------
function createFakeFetch() {
  const seen = [];
  const json = (status, body) =>
    new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

  async function fakeFetch(url, init) {
    seen.push({ url, method: init.method, headers: init.headers, body: init.body });
    const { pathname, search } = new URL(url);
    if (pathname === "/users" && init.method === "GET") return json(200, { data: [{ id: 1, name: "Asha" }], search });
    if (pathname === "/users" && init.method === "POST") return json(201, { data: { id: 2, ...JSON.parse(init.body) } });
    if (pathname === "/me") {
      if (init.headers.Authorization !== "Bearer secret") return json(401, { message: "Not signed in" });
      return json(200, { data: { name: "Asha" } });
    }
    if (pathname === "/empty") return new Response(null, { status: 204 });
    if (pathname === "/offline") throw new TypeError("fetch failed");
    return json(404, { message: "Not found" });
  }
  fakeFetch.seen = seen;
  return fakeFetch;
}

async function main() {
  const fakeFetch = createFakeFetch();
  const client = createHttpClient({ baseUrl: "https://api.test/", fetchImpl: fakeFetch });
  const order = [];

  // Request interceptors: log, then add the auth header. They run in this order.
  client.interceptors.request.use((config) => {
    order.push("request A");
    return config;
  });
  client.interceptors.request.use((config) => {
    order.push("request B");
    return { ...config, headers: { ...config.headers, Authorization: "Bearer secret" } };
  });
  // Response interceptor: unwrap the { data } envelope the server uses.
  client.interceptors.response.use((response) => {
    order.push("response A");
    const body = response.data;
    return body && typeof body === "object" && "data" in body ? { ...response, data: body.data } : response;
  });

  // STEP 5: checks. The script throws when something is wrong.
  const users = await client.get("users", { params: { page: 2 } });
  assert.deepStrictEqual(users, [{ id: 1, name: "Asha" }]);
  assert.strictEqual(fakeFetch.seen[0].url, "https://api.test/users?page=2");
  assert.deepStrictEqual(order, ["request A", "request B", "response A"]);
  console.log("1. GET with base url, params and unwrap:", JSON.stringify(users));

  const created = await client.post("/users", { name: "Ben" });
  assert.deepStrictEqual(created, { id: 2, name: "Ben" });
  const sent = fakeFetch.seen[1];
  assert.strictEqual(sent.body, '{"name":"Ben"}');
  assert.strictEqual(sent.headers["Content-Type"], "application/json");
  console.log("2. POST sends JSON:", sent.body);

  assert.strictEqual(fakeFetch.seen[1].headers.Authorization, "Bearer secret");
  console.log("3. interceptor added the Authorization header");

  // Non 2xx becomes an HttpError that carries status and parsed body.
  await assert.rejects(client.get("/nothing"), (err) => {
    assert.ok(err instanceof HttpError);
    assert.strictEqual(err.status, 404);
    assert.deepStrictEqual(err.data, { message: "Not found" });
    return true;
  });
  console.log("4. 404 rejects with HttpError");

  // An error handler that RECOVERS: the caller gets a fallback instead of a rejection.
  const forgiving = createHttpClient({ baseUrl: "https://api.test", fetchImpl: fakeFetch });
  forgiving.interceptors.response.use(undefined, (err) => {
    if (err.status === 404) return { data: "fallback" };
    throw err; // everything else keeps failing
  });
  assert.strictEqual(await forgiving.get("/nothing"), "fallback");
  await assert.rejects(forgiving.get("/offline"), { name: "HttpError", status: 0 });
  console.log("5. error interceptor recovered a 404, rethrew a network error");

  // Eject removes an interceptor.
  const plain = createHttpClient({ baseUrl: "https://api.test", fetchImpl: fakeFetch });
  const id = plain.interceptors.request.use((c) => ({ ...c, headers: { ...c.headers, Authorization: "Bearer secret" } }));
  assert.deepStrictEqual(await plain.get("/me"), { data: { name: "Asha" } });
  plain.interceptors.request.eject(id);
  await assert.rejects(plain.get("/me"), { status: 401 });
  console.log("6. eject removed the auth interceptor (401 again)");

  // Empty body must not crash JSON.parse.
  assert.strictEqual(await plain.get("/empty"), null);
  console.log("7. 204 with empty body gives null");
}

main().catch((err) => {
  console.error("FAILED:", err.message);
  process.exitCode = 1;
});
