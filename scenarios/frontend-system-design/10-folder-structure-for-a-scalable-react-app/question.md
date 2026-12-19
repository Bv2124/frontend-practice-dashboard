# Folder structure for a scalable React app

You are the tech lead of a new React + TypeScript app (Vite or Next.js) for an online banking portal: login, accounts, transfers, cards, statements and settings. Six to twelve developers will work in parallel and the app will grow for years. The first prototype used `components/`, `hooks/`, `utils/` and `pages/` folders, and after a few months nobody knows where things go and every PR touches ten folders.

## Task
Propose a folder structure and the rules that keep it healthy.

1. Show the **top-level layout** and one fully expanded **feature folder**.
2. Say where each of these lives: a reusable `Button`, the transfer form, the API client, the `useAccounts` hook, shared types, route definitions, global providers, test utilities, the design tokens, constants and environment config.
3. Explain the **dependency rules** (who may import whom) and how you would **enforce** them with tooling.
4. Compare **group by type** and **group by feature**, with trade-offs.
5. Explain how the structure evolves: when to extract shared code, when to add a monorepo package, and what to do with a 1,500 line component.
6. Mention naming, barrel files (`index.ts`) and colocation of tests and styles.

## What a strong answer covers
- A clear principle (feature first, shared at the bottom) rather than a list of folders.
- Public APIs per feature and a one-way dependency graph.
- Automated enforcement, not a wiki page nobody reads.
- Awareness that structure is a tool for change, and that there is no single correct tree.
