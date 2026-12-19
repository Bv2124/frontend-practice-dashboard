# Micro-frontends

A company has a large web app for online banking with **eight teams** (accounts, cards, payments, investments, support, onboarding, settings, a shell). Today it is one React monolith: a single repository, one build that takes 25 minutes, and one release every two weeks. Teams constantly block each other with merge conflicts and release coordination.

The CTO asks: **should we move to micro-frontends, and if so, how?** Design the architecture and explain the trade-offs.

You have about 45 minutes.

## Requirements

**Functional**
- Each team can build, test and deploy its part independently, on its own schedule.
- Users still get one coherent application: one URL space, one navigation, consistent look and feel, single sign-on.
- Parts can be shown inside each other (for example a "recent payments" widget on the accounts page).
- Rollback of one team's release must not affect the others.

**Non-functional**
- No significant performance regression: initial load and navigation stay fast, no duplicated copies of React or the design system.
- Failure isolation: if the cards module breaks, the rest of the app keeps working.
- Security: shared session, strict content security policy, no leaking of sensitive state between modules.
- Teams keep consistent accessibility and quality standards.

## What to cover

1. Why (and why not): the problem it solves and its cost.
2. Integration options and your choice.
3. Shell, routing, shared dependencies, design system.
4. Communication and shared state.
5. Deployment, versioning, testing, observability.
6. Performance and failure isolation.
7. Trade-offs and an alternative (modular monolith).

## Example scenarios

| Situation | Expected behaviour |
|---|---|
| Cards team ships on a Tuesday | Only the cards bundle changes; the shell and other teams are untouched |
| Cards module throws at render | An error boundary shows "Cards are unavailable" and the rest of the shell works |
| Two modules need the current user | They read it from a shared, read-only contract provided by the shell |
| Payments page embeds the "recent payments" widget in accounts | Accounts loads it at runtime by name, with no code dependency on the payments repo |
| A critical bug is found in release 12 of investments | Its manifest is pointed back to release 11 in seconds |
