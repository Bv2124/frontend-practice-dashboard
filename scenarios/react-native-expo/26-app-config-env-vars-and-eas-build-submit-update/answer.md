# App config, env vars and EAS: Build, Submit, Update

**EAS (Expo Application Services) builds your binaries, submits them to the stores, and ships JavaScript-only fixes over the air.** The app's config (`app.json` or `app.config.js`) describes identity and native settings, `eas.json` describes how to build, and `runtimeVersion` ties an over-the-air update to the native binary it is safe to run on.

## Analogy
Think of a **restaurant chain**. `eas build` is opening a new branch (a whole new building, slow, needs a licence from the council = store review). `eas update` is **swapping the menu cards** in branches that already exist (fast, no licence), but only if the new menu fits the kitchen equipment already installed. `runtimeVersion` is the note that says "this menu needs kitchen model 2".

## Key points

**The three EAS commands**

| Command | What it does | Store review? |
|---|---|---|
| `eas build` | Builds the native binary in the cloud (.ipa / .aab / dev client) | n/a |
| `eas submit` | Uploads a finished build to App Store Connect / Google Play | Yes, the store reviews it |
| `eas update` | Publishes a new JS bundle + assets to an update channel | No (within store rules) |

**`app.json` vs `app.config.js`**

```js
// app.config.js: dynamic, can read process.env at build time
const IS_PROD = process.env.APP_VARIANT === "production";

module.exports = ({ config }) => ({
  ...config,
  name: IS_PROD ? "Shop" : "Shop (Staging)",
  slug: "shop",
  ios: { bundleIdentifier: IS_PROD ? "com.example.shop" : "com.example.shop.staging" },
  android: { package: IS_PROD ? "com.example.shop" : "com.example.shop.staging" },
  runtimeVersion: { policy: "appVersion" },
  updates: { url: "https://u.expo.dev/<project-id>" },
  extra: { eas: { projectId: "<project-id>" } },
});
```

Use plain `app.json` when everything is static; switch to `app.config.js` when name, bundle id or values differ per environment.

**Env vars: what is and is not secret**

| Variable | Where it ends up | Secret? |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | Inlined into the JS bundle at build time | **No**, anyone can read it |
| `process.env.APP_VARIANT` in `app.config.js` | Used while generating config | Not shipped as a variable, but values you put in `extra` are |
| EAS secret | Available to the build machine / config only | Yes, but do not copy it into the bundle |
| Payment secret key | Your **backend** | Yes. Never in the app |

```ts
// Fine: a public, per-environment value
const api = process.env.EXPO_PUBLIC_API_URL;      // replaced at build time
fetch(`${api}/products`);
```

A mobile binary can be unzipped and its bundle read. If the app needs to call a provider with a secret, the **app calls your backend**, and the backend holds the key. The mistaken `EXPO_PUBLIC_STRIPE_SECRET` must be removed, and the key **rotated** because it is already exposed.

**Build profiles: `eas.json`**

```json
{
  "cli": { "appVersionSource": "remote" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "env": { "EXPO_PUBLIC_API_URL": "https://dev.api.example.com", "APP_VARIANT": "development" }
    },
    "preview": {
      "distribution": "internal",
      "channel": "staging",
      "env": { "EXPO_PUBLIC_API_URL": "https://staging.api.example.com", "APP_VARIANT": "staging" }
    },
    "production": {
      "channel": "production",
      "autoIncrement": true,
      "env": { "EXPO_PUBLIC_API_URL": "https://api.example.com", "APP_VARIANT": "production" }
    }
  },
  "submit": { "production": {} }
}
```

```bash
eas build --profile production --platform all
eas submit --profile production --platform ios
eas update --channel production --message "Fix cart total rounding"
```

**Over-the-air updates: how they connect**

```mermaid
flowchart LR
  B["eas build --profile production"] -->|"channel: production, runtimeVersion 1.4.0"| S["Installed app on user device"]
  U["eas update --channel production"] -->|"JS bundle for runtimeVersion 1.4.0"| C["Update server"]
  S -->|"on launch: any update for my channel and runtimeVersion?"| C
  C -->|"yes: download"| S
```

- **Channel**: a name baked into the build (`production`, `staging`). Builds on a channel get updates from the branch linked to it.
- **runtimeVersion**: an update is only delivered to binaries with the **same** runtimeVersion. Change it whenever native code changes (new library, SDK upgrade, new permission), so an old binary never receives JS that expects native code it does not have.
- A new runtimeVersion means a **new store build**, then OTA updates continue on top of it.

| An OTA update **can** change | An OTA update **cannot** change |
|---|---|
| JS code, screens, logic, bug fixes | Native modules / new native libraries |
| Images, fonts and other bundled assets | Permissions, Info.plist, AndroidManifest |
| Copy, styles, feature flags in JS | App name, icon, bundle id, URL scheme, entitlements |
| | Expo SDK / React Native version |

Store rules: updates should keep the app's purpose and features as reviewed, not ship a different product. Roll back by publishing a previous update (or republishing the last good one) to the same channel.

## What to say in the interview
"Config in `app.config.js` so name and bundle id differ per environment, build profiles in `eas.json` for development, preview and production, each pointing at a channel. `EXPO_PUBLIC_` variables are inlined into the bundle, so they are public configuration like an API URL; real secrets live on the backend and the app calls that. JS-only fixes go out with `eas update` on the production channel, no store review. Anything that touches native code or config needs a new build and a new `runtimeVersion`, then `eas submit`. Updates only reach binaries with a matching runtimeVersion, which keeps old installs from running incompatible JS."

## Common mistakes
- Putting a secret in an `EXPO_PUBLIC_` variable (or in `extra`) because it "worked". It is readable by every user.
- Publishing an OTA that needs a new native library without bumping `runtimeVersion`: older binaries crash.
- Same channel for staging and production, so a staging test update reaches real users.
- Forgetting that env values are fixed at build time (`EXPO_PUBLIC_`), so changing one needs a new build or update, not a server restart.
- Assuming OTA bypasses all store rules, or using it to change the product's core purpose.

## Common follow-up questions
- How would you do a staged rollout of an update and roll it back quickly?
- What is the difference between a channel and a branch in EAS Update?
- How do you let QA install internal builds on devices (internal distribution, TestFlight)?
- How do you handle the first launch when a new update is downloaded (reload now vs on next launch)?
- How would you wire `eas build` and `eas update` into CI?
