# App config, env vars and EAS: Build, Submit, Update

You are setting up delivery for an Expo app with three environments (development, staging, production). The product owner wants "instant bug fixes without waiting for store review", and a teammate has put an API secret in `EXPO_PUBLIC_STRIPE_SECRET` "so the app can call the payment API".

**Your task:** explain how you would configure the app and the EAS pipeline, and correct the secret mistake.

## What a good answer covers
- `app.json` vs `app.config.js` (dynamic config, per-environment values).
- `EXPO_PUBLIC_` env vars: inlined into the bundle at build time, **visible to users**, never secrets. Where real secrets live (a backend, EAS secrets for build-time tooling only).
- `eas.json` **build profiles** (development, preview, production) and what `eas build`, `eas submit` and `eas update` each do.
- **OTA updates**: channels, branches and **runtimeVersion**; what an OTA can change (JS, assets) and cannot (native code, permissions, config).
- A safe rollout and rollback story.
