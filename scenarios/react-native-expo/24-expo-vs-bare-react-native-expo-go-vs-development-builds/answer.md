# Expo vs bare React Native: Expo Go vs development builds

**Expo is a framework and toolchain on top of React Native, and you can use it with or without hand-maintained native folders.** Expo Go is a ready-made sandbox app for quick prototyping; a **development build** is your own app binary with your native dependencies, which is what real projects use.

## Analogy
Expo Go is a **hotel room**: furnished, ready in seconds, but you cannot knock down a wall or bring your own plumbing. A development build is **your own flat built from a plan**: you can add any fixture, and if you lose it you rebuild it from the plan (your config) instead of repairing it by hand.

## Key points

| | Expo Go | Development build | Production build |
|---|---|---|---|
| What it is | Prebuilt app from the store | Your app + `expo-dev-client` | Release binary (.ipa / .aab) |
| Native code | Only what is baked into Expo Go | Anything (your libraries, plugins) | Same as dev build, no dev tools |
| JS reload | Fast Refresh from Metro | Fast Refresh from Metro | Bundled, no Metro |
| App identity | Runs as "Expo Go" | Your bundle id, icon, name | Your bundle id |
| Good for | Learning, quick demos | Daily development | Store release |
| Built how | Nothing to build | `eas build --profile development` or `npx expo run:ios` | `eas build --profile production` |

**Managed vs bare today**
- *Old story:* "managed" meant no native folders and limited features; "ejecting" was a one-way trip to bare.
- *Current story:* **Continuous Native Generation (CNG)**. `ios/` and `android/` are generated from `app.json` + config plugins by `npx expo prebuild`, and can be thrown away and regenerated. You keep Expo's tooling and still use any native library.
- A **bare** project is just a project where you commit `ios/` and `android/` and edit them by hand. You can still install the Expo modules in it.

```mermaid
flowchart LR
  A["app.json / app.config.js"] --> P["npx expo prebuild"]
  B["config plugins (in dependencies)"] --> P
  P --> I["ios/ (generated)"]
  P --> D["android/ (generated)"]
  I --> E["EAS Build or local build"]
  D --> E
  E --> F["Development build / production binary"]
```

**Config plugins** are small functions that modify native config during prebuild: Info.plist keys, AndroidManifest permissions, entitlements, Gradle settings. Most native libraries ship one; you register it in config:

```json
{
  "expo": {
    "name": "Shop",
    "slug": "shop",
    "ios": { "bundleIdentifier": "com.example.shop" },
    "android": { "package": "com.example.shop" },
    "plugins": [
      "expo-router",
      ["expo-camera", { "cameraPermission": "Scan product barcodes." }],
      "expo-secure-store"
    ]
  }
}
```

**Going from Expo Go to a development build**

```bash
npx expo install expo-dev-client            # adds the dev launcher UI
eas build --profile development --platform ios   # cloud build, install on device
# or locally, no cloud: generates native folders and builds
npx expo run:android
npx expo start --dev-client                 # Metro, open it in your own app
```

`eas.json` (profile used above):

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    }
  }
}
```

**What Expo Go cannot do**
- Load a third-party library with its own native code (payments SDK, Bluetooth, custom analytics).
- Use your own bundle id, URL scheme, app icon, splash or entitlements.
- Behave like production for things tied to your app identity (universal links, some push and auth redirect setups).
- Match your exact SDK or native versions (it ships one SDK at a time).

**When bare is justified (rare)**
- You are adding React Native to an **existing native app** (brownfield).
- A legal or platform constraint forces hand control of native projects that a config plugin cannot express, and writing a plugin is not realistic.
- Even then, you can usually keep Expo modules and EAS.

## What to say in the interview
"Expo Go is great for the first day, but it only contains the native code Expo shipped. The moment we need a library with native code, I move to a **development build**: `expo-dev-client` plus `eas build --profile development`. We do not eject anymore. With prebuild and CNG, `ios/` and `android/` are generated from `app.json` and config plugins, so native changes live in config, are reviewable, and upgrades are a regenerate. I would only go bare for brownfield integration or a native change a plugin genuinely cannot express."

## Common mistakes
- Saying "Expo cannot use native modules". It cannot in **Expo Go**, but a development build can.
- Hand editing generated `ios/` and `android/` and then losing the changes on the next prebuild. Put the change in a config plugin.
- Committing generated native folders without deciding on it (either commit and own them, or git-ignore and regenerate).
- Testing push, deep links, or auth redirects only in Expo Go and finding they behave differently in the real app.
- Forgetting to rebuild the dev client after installing a library with native code (JS reload alone will not load it).

## Common follow-up questions
- What does `npx expo prebuild --clean` do, and what happens to hand edits?
- Can I still use a library that does not have a config plugin?
- How do `expo run:ios` and `eas build` differ (local vs cloud build)?
- How do you upgrade the Expo SDK in a project that uses CNG?
- Where does the Expo Modules API fit in when I need my own native code?
