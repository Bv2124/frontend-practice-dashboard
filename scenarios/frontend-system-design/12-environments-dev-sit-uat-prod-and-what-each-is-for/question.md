# Environments (Dev, SIT, UAT, Prod) and what each is for

A new developer joins your team and asks: "Why do we have four environments? Can I not just test on dev and push to prod?" The release process in your company uses **Dev**, **SIT** (system integration testing), **UAT** (user acceptance testing) and **Prod**.

## Task
Explain the environments to the new hire and the interviewer.

1. State the **purpose, audience, data and release cadence** of each environment in a table.
2. Explain what **kind of testing** belongs in each, and who signs off.
3. Show how a change **flows** from a developer's laptop to production, including what is promoted (the build) and what differs (configuration).
4. Explain how a **frontend** handles configuration per environment (API URLs, feature flags, analytics keys) without rebuilding, and what must **never** differ.
5. Cover **data and security**: test data, anonymisation, secrets, access control, third-party sandboxes.
6. Mention common problems (environment drift, shared SIT being broken, testing in prod) and modern alternatives (ephemeral preview environments, feature flags).

## What a strong answer covers
- Each environment answers a different question.
- Build once, promote everywhere.
- Parity with production grows as you move right.
- Practical details: URLs, config, data, access, ownership.
