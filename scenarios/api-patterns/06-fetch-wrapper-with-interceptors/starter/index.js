// Implement createHttpClient, then run the file and read the labelled output.

// One error type for every failure. `status` 0 means "no response" (network error).
class HttpError extends Error {
  constructor(message, { status = 0, data = null, url = "" } = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.data = data;
    this.url = url;
  }
}

// TODO: return an object { use(fulfilled, rejected) -> id, eject(id), forEach(callback) }.
// Hint: keep an array of { fulfilled, rejected }. eject sets that slot to null.
function createInterceptorManager() {
  return {
    use() {
      return 0;
    },
    eject() {},
    forEach() {},
  };
}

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

  // TODO: call fetchImpl(config.url, { method, headers, body }).
  // TODO: if fetchImpl throws, throw new HttpError("Network error: ...", { url }).
  // TODO: read res.text(), JSON.parse it when content-type is JSON and the text is not empty.
  // TODO: if !res.ok throw new HttpError("HTTP " + res.status, { status, data, url }).
  // TODO: return { status, ok, data, headers, config }.
  async function dispatch(config) {
    return { status: 200, ok: true, data: null, headers: new Headers(), config };
  }

  function request(method, path, options = {}) {
    const headers = { ...defaultHeaders, ...options.headers };
    let body = options.body;
    // TODO: objects must be sent as JSON: JSON.stringify(body) and set Content-Type.
    const config = { method, url: buildUrl(baseUrl, path, options.params), headers, body };

    // TODO: start from Promise.resolve(config), then chain:
    //   1. every request interceptor:  chain = chain.then(fulfilled, rejected)
    //   2. dispatch
    //   3. every response interceptor
    //   4. finally return only response.data
    return Promise.resolve(config).then(dispatch).then((response) => response.data);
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
    const { pathname } = new URL(url);
    if (pathname === "/users" && init.method === "GET") return json(200, { data: [{ id: 1, name: "Asha" }] });
    if (pathname === "/users" && init.method === "POST") return json(201, { data: { id: 2, ...JSON.parse(init.body) } });
    if (pathname === "/offline") throw new TypeError("fetch failed");
    return json(404, { message: "Not found" });
  }
  fakeFetch.seen = seen;
  return fakeFetch;
}

async function main() {
  const fakeFetch = createFakeFetch();
  const client = createHttpClient({ baseUrl: "https://api.test/", fetchImpl: fakeFetch });

  client.interceptors.request.use((config) => ({
    ...config,
    headers: { ...config.headers, Authorization: "Bearer secret" },
  }));
  // Unwrap the { data } envelope the server uses.
  client.interceptors.response.use((response) => ({ ...response, data: response.data?.data ?? response.data }));

  const users = await client.get("users", { params: { page: 2 } });
  console.log("1. users:", JSON.stringify(users), "(target: [{\"id\":1,\"name\":\"Asha\"}])");
  console.log("2. url:", fakeFetch.seen[0]?.url, "(target: https://api.test/users?page=2)");
  console.log("3. auth header:", fakeFetch.seen[0]?.headers?.Authorization, "(target: Bearer secret)");

  try {
    await client.get("/nothing");
    console.log("4. 404 did not reject (target: reject with HttpError status 404)");
  } catch (err) {
    console.log("4. rejected with", err.name, err.status, "(target: HttpError 404)");
  }
}
main();
