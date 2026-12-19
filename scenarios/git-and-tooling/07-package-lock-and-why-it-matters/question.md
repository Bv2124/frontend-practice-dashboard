# package-lock and why it matters

A developer says: "Our build passes on my laptop but fails in CI, and a teammate gets a different error. `package.json` is identical for all of us. Also, someone added `package-lock.json` to `.gitignore` to avoid merge conflicts."

## Task
1. What is `package-lock.json` and how does it differ from `package.json`?
2. Why can the same `package.json` produce different installs without it? Give a concrete example.
3. When do you run `npm install` and when `npm ci`?
4. Should the lock file be committed? What about for a library?
5. How do you review lock file changes in a PR, and how do you fix a merge conflict inside it?

## What a good answer covers
- Ranges versus pinned exact versions, transitive dependencies.
- Reproducible builds, speed, and supply chain safety (integrity hashes).
- `npm ci`, `npm install`, deleting `node_modules` and the lock file as a last resort.
- Rules for applications versus libraries.
