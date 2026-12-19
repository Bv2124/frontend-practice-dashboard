# Secure storage, auth tokens and deep links

**Keep secrets in the platform's secure store (Keychain on iOS, Keystore-backed storage on Android), keep short-lived tokens in memory, and make one request at a time refresh an expired token.** For sign-in and links, use the system browser with the authorization code + PKCE flow and verified universal / app links instead of bare custom schemes.

## Analogy
`AsyncStorage` is **a note on the fridge**: anyone with access to the kitchen (a rooted device, a backup, a debugger) can read it. `expo-secure-store` is **a safe bolted to the wall**: the operating system guards it. The access token is a **day pass** that opens doors for a short time; the refresh token is the **membership card** at reception that gets you a new day pass, so it is guarded far more carefully.

## Key points

**Where to store what**

| Storage | Encrypted / OS protected | Good for | Not for |
|---|---|---|---|
| In-memory (state, a module variable) | n/a, gone on app kill | Access token while the app is open | Anything that must survive restart |
| `expo-secure-store` | Yes (Keychain / Keystore) | **Refresh token**, small secrets | Large data (small value limit), lists, cache |
| `AsyncStorage` | **No**, plain text | Non-sensitive prefs, cached lists, onboarding flags | Any token or credential |
| SQLite / MMKV files | Not by default | App data | Secrets (unless you encrypt, with the key in secure store) |

```ts
import * as SecureStore from "expo-secure-store";

const REFRESH_KEY = "refresh_token";
export const saveRefresh = (t: string) => SecureStore.setItemAsync(REFRESH_KEY, t);
export const loadRefresh = () => SecureStore.getItemAsync(REFRESH_KEY);
export const clearRefresh = () => SecureStore.deleteItemAsync(REFRESH_KEY);
```

- Access token: short lived (minutes), held in memory. Refresh token: long lived, in secure store, ideally **rotated** (each refresh returns a new one and invalidates the old).
- On logout: clear both, clear any cached user data, and ask the server to revoke the refresh token.
- Never log tokens, never put them in URLs, never put them in an `EXPO_PUBLIC_` variable.

**Refresh on 401 with one in-flight refresh**

```ts
let accessToken: string | null = null;
let refreshing: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  // all concurrent callers share the same promise
  if (!refreshing) {
    refreshing = (async () => {
      const refresh = await loadRefresh();
      if (!refresh) throw new Error("signed-out");
      const res = await fetch(`${API}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: refresh }),
      });
      if (!res.ok) throw new Error("refresh-failed");
      const data = await res.json();
      accessToken = data.accessToken;
      await saveRefresh(data.refreshToken);      // rotated token
      return data.accessToken as string;
    })().finally(() => { refreshing = null; });
  }
  return refreshing;
}

export async function api(path: string, init: RequestInit = {}, retry = true): Promise<Response> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${accessToken}` },
  });
  if (res.status !== 401 || !retry) return res;
  try {
    await refreshAccessToken();
  } catch {
    await signOut();                              // refresh failed: back to login
    return res;
  }
  return api(path, init, false);                  // retry exactly once
}
```

```mermaid
sequenceDiagram
  participant A as Request A
  participant B as Request B
  participant R as Refresh promise
  participant S as Server
  A->>S: GET /orders (expired token)
  B->>S: GET /profile (expired token)
  S-->>A: 401
  S-->>B: 401
  A->>R: start refresh
  B->>R: join the same promise
  R->>S: POST /auth/refresh
  S-->>R: new access + refresh tokens
  R-->>A: new token
  R-->>B: new token
  A->>S: retry /orders
  B->>S: retry /profile
```

Without the shared promise, two parallel refreshes with a rotating refresh token make the second one fail (the old token is already used), logging the user out for no reason.

**Deep links**

| | Custom scheme `myapp://` | Universal link (iOS) / App link (Android) `https://` |
|---|---|---|
| Ownership | First-come, any app can claim it | **Verified** against a file on your domain |
| If app is not installed | Nothing / error | Opens the website |
| Security | Weak for auth callbacks | Stronger, preferred |
| Setup | `scheme` in `app.json` | Associated domains (iOS) + `assetlinks.json` / `apple-app-site-association` on your domain |

```ts
import * as Linking from "expo-linking";

const url = Linking.createURL("reset-password", { queryParams: { token: "abc" } });

// cold start: the link that launched the app
const initial = await Linking.getInitialURL();

// app already running
const sub = Linking.addEventListener("url", ({ url }) => {
  const { path, queryParams } = Linking.parse(url);
});
```

With Expo Router, deep links map straight to file routes (`/reset-password`), so you mostly configure the `scheme` / associated domains and guard the target route.

**OAuth with `expo-auth-session` and PKCE**

```mermaid
flowchart LR
  A["App creates code_verifier + code_challenge"] --> B["Open system browser to provider /authorize"]
  B --> C["User signs in"]
  C --> D["Provider redirects to app link with code"]
  D --> E["App sends code + code_verifier to token endpoint"]
  E --> F["Access + refresh tokens"]
  F --> G["Refresh token to SecureStore"]
```

- Use the **authorization code** flow in the **system browser** (never an embedded webview), with **PKCE**: the app proves it started the flow by sending the original `code_verifier`, so a stolen `code` is useless. A mobile app cannot keep a client secret, so PKCE replaces it.
- Validate the `state` parameter to defend against forged redirects.

## What to say in the interview
"Tokens never go in AsyncStorage because it is unencrypted. The refresh token lives in `expo-secure-store`, which uses the Keychain and Keystore, and the short-lived access token stays in memory. For 401s I use a single in-flight refresh promise so parallel requests share one refresh call, retry once, and sign out if refresh fails. For Google sign-in I use `expo-auth-session` with the authorization code flow and PKCE in the system browser. For links I prefer verified universal links and app links over custom schemes, handle both the initial URL and the running-app event with `expo-linking`, and guard the target route in the layout."

## Common mistakes
- Storing tokens in `AsyncStorage` or logging them.
- Refreshing in every failed request, causing a refresh stampede and rotated-token failures.
- Infinite retry loops after a 401 (retry exactly once, then sign out).
- Using an embedded webview for OAuth or a client secret inside the app.
- Using a custom scheme for the OAuth redirect and not validating `state`.
- Forgetting to clear secure storage and caches on logout.

## Common follow-up questions
- What do you do when the user is offline and the access token has expired?
- How do you require biometrics to read a stored value?
- How do you handle a deep link that arrives while the user is signed out?
- What is a refresh token rotation and reuse detection?
- How do you test the 401 refresh logic (mock `fetch`, fake timers)?
