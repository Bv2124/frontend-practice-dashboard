# Env variables and NEXT_PUBLIC_

**Environment variables keep configuration and secrets out of source code. In Next.js only variables whose name starts with `NEXT_PUBLIC_` are sent to the browser**; all others stay on the server.

## Analogy
The **company safe versus the notice board**. Secrets live in the safe (server only). `NEXT_PUBLIC_` values are pinned on the notice board in the lobby: anyone who walks by can read them.

## Key points
- Server only (Server Components, Route Handlers, Server Actions, middleware, `next.config`): every variable in `process.env`.
- Browser: only `NEXT_PUBLIC_*`. A non prefixed variable read in a Client Component is `undefined`.
- `NEXT_PUBLIC_*` values are **inlined at build time**: the build replaces `process.env.NEXT_PUBLIC_API_BASE` with the literal string. Changing it later needs a **rebuild**. Dynamic access such as `process.env[name]` is not inlined.
- Anything `NEXT_PUBLIC_` is public: never put secrets there, they are visible in the bundle and the network tab.
- Files and priority (highest wins): `process.env` of the shell, `.env.$(NODE_ENV).local`, `.env.local` (not loaded in `test`), `.env.$(NODE_ENV)`, `.env`.
- `.env.local` holds personal and secret values and must be in `.gitignore`. Commit only a `.env.example` with fake values.
- Variables referenced in `.env` files can use `$OTHER_VAR` expansion.
- Server variables are read at **runtime** when the code runs on the server, so one build can be reused across environments for server config. For the browser either rebuild per environment, or expose the value through a server rendered prop or an API route.
- Validate at startup (a small `zod` schema in `env.ts`) so a missing variable fails fast and with a clear message.

## Example

```ts
// lib/env.ts (server only helper)
import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.string().url(),
  STRIPE_SECRET_KEY: z.string().min(1),
});

export const env = schema.parse(process.env); // throws early with a clear error
```

```tsx
// components/Analytics.tsx
"use client";

export function Analytics() {
  // Inlined at build time: ends up as the literal "G-12345" in the bundle.
  const id = process.env.NEXT_PUBLIC_ANALYTICS_ID;
  return <script data-id={id} />;
}
```

## Where each variable is readable

| Variable | Server code | Client code | Notes |
|---|---|---|---|
| `DATABASE_URL` | yes | no (`undefined`) | keep private |
| `STRIPE_SECRET_KEY` | yes | no | never prefix with `NEXT_PUBLIC_` |
| `NEXT_PUBLIC_API_BASE` | yes | yes (inlined) | public, build time |
| `NEXT_PUBLIC_ANALYTICS_ID` | yes | yes (inlined) | public, build time |

## What to say in the interview
"I keep secrets in server only variables, loaded from `.env.local` or the host's secret store, and never commit them. Only `NEXT_PUBLIC_` variables reach the browser, and they are inlined at build time, so they are public and need a rebuild to change. I validate the environment at startup with zod."

## Common mistakes
- Putting a secret behind `NEXT_PUBLIC_` because "the client needs it". Proxy the call through a Route Handler instead.
- Expecting a `NEXT_PUBLIC_` change to apply without a rebuild.
- Reading `process.env[key]` dynamically in client code (it is not replaced).
- Committing `.env.local`.
- Importing a server only module with secrets in a Client Component (use the `server-only` package to fail the build).

## Common follow-up questions
- How do you keep secrets out of client bundles? (`import "server-only"`)
- How do you set variables on a host such as Vercel? (project settings per environment)
- How do you load env vars outside Next, for example in a script? (`@next/env` `loadEnvConfig`)
- What is the difference between build time and runtime config?
