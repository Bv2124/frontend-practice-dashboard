# StrictMode double effect

**In development, `<StrictMode>` mounts every component, immediately unmounts it and mounts it again, so each effect runs setup, cleanup, setup.** It is a stress test that exposes effects whose cleanup does not fully undo their setup.

## Analogy
A fire drill. They make you leave and re-enter the building once, so that problems with the exits show up before there is a real fire.

## Key points
- Development only. Production runs each effect once on mount.
- Since React 18 StrictMode also renders twice and calls updater functions and reducers twice, to catch impure code.
- A correct effect is **symmetric**: setup then cleanup leaves no trace, and a second setup works exactly like the first.
- Fix: write a proper cleanup (`disconnect`, `removeEventListener`, `clearInterval`, abort the request).
- For requests, the second run is harmless with an abort or `ignore` flag. The extra call in dev is expected, a cache library avoids duplicates.
- One-off things that must happen once per page (analytics page view) belong in an event handler, a module level guard or the framework router, not in a hack around StrictMode.
- A `useRef` flag that skips the second run hides the bug: the component is still not safe to unmount and remount (Fast Refresh, Suspense, Offscreen, future features).
- Removing `<StrictMode>` to make the double effect disappear is the wrong lesson.

## What to say in the interview
"StrictMode intentionally runs setup, cleanup, setup on mount in development to verify that effects can be torn down and restarted. If I see a duplicated connection or request, my effect is missing a cleanup. I fix the cleanup, I do not add an 'already ran' flag, because the component must be resilient to being unmounted and remounted."

## Common mistakes
- Thinking "React runs my effect twice, that is a React bug" and removing StrictMode.
- Guarding with `useRef(false)` to skip the second run.
- Doing non idempotent work (charging a card, sending an email) inside an effect.

## Common follow-up questions
- What differs in production? (Single run, no double render.)
- How do you test an effect's cleanup? (Unmount in the test and assert the subscription is gone.)
- How does Fast Refresh relate to this? (It also re-runs effects; symmetric effects survive it.)
