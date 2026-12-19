# package-lock and why it matters

**`package-lock.json` records the exact version of every installed package, including transitive dependencies, so every install produces the same `node_modules` tree.** `package.json` says what versions you accept (ranges); the lock file says what you actually got.

## Analogy
`package.json` is a **shopping list** ("any 1.x milk, about 2 litres"). The **lock file is the receipt**: exact brand, size, batch number and where it came from. If someone else shops from the list on another day they may come home with something different. If they use the receipt they get exactly the same basket.

## What is inside

```json
{
  "name": "shop-ui",
  "lockfileVersion": 3,
  "packages": {
    "": { "dependencies": { "axios": "^1.7.2" } },
    "node_modules/axios": {
      "version": "1.7.4",
      "resolved": "https://registry.npmjs.org/axios/-/axios-1.7.4.tgz",
      "integrity": "sha512-...",
      "dependencies": { "follow-redirects": "^1.15.6", "form-data": "^4.0.0" }
    },
    "node_modules/follow-redirects": { "version": "1.15.6", "integrity": "sha512-..." }
  }
}
```

- **version:** the exact version chosen.
- **resolved:** where the tarball came from.
- **integrity:** a hash (SRI). npm verifies the download against it, which protects against a tampered or swapped package.
- Transitive dependencies (the dependencies of your dependencies) are pinned too. You do not control those ranges in `package.json`, only the lock file does.

## The problem without it

```mermaid
sequenceDiagram
  participant A as Dev A (Monday)
  participant R as npm registry
  participant B as CI (Friday)
  A->>R: install axios ^1.7.2
  R-->>A: 1.7.4 (plus follow-redirects 1.15.6)
  Note over R: Maintainer publishes axios 1.8.0 with a regression
  B->>R: install axios ^1.7.2 (no lock file)
  R-->>B: 1.8.0
  Note over B: Build fails, works on Dev A
```

The ranges in `package.json` stayed the same but the resolved versions changed. A transitive dependency can change even if none of your direct ones did. With a lock file, both machines install 1.7.4.

## npm install vs npm ci
| | `npm install` | `npm ci` |
|---|---|---|
| Reads | `package.json`, uses lock file as a guide | the lock file only |
| Writes lock file | may update it | never |
| Existing `node_modules` | reuses | deletes it first |
| If lock and `package.json` disagree | fixes the lock file | fails with an error |
| Speed | slower | faster, skips resolution |
| Use for | adding or updating dependencies locally | CI, Docker builds, deploys |

```bash
# Local: change deps, commit both files
npm install zod
git add package.json package-lock.json

# CI / Docker: exact, reproducible, fails fast on drift
npm ci
```

Yarn uses `yarn.lock` with `--frozen-lockfile` (`--immutable` in Yarn Berry); pnpm uses `pnpm-lock.yaml` with `pnpm install --frozen-lockfile`.

## Should I commit it?
- **Applications and sites:** yes, always. It is how you get reproducible builds, and CI caches can key on its hash.
- **Libraries published to npm:** commit it for your own CI and development, but it is **not published** (npm ignores it), so consumers resolve ranges themselves. Test against the newest versions in range too.
- **Never** put it in `.gitignore` to avoid conflicts. That swaps an occasional merge conflict for random breakages.

## Reviewing and fixing
- In PRs, a lock file diff should match the intent. Adding one library should not rewrite hundreds of unrelated lines. Look at the `resolved` URLs: they should point to your registry, not unknown hosts.
- Do not hand edit it. Merge conflict recipe:

```bash
git merge main                      # conflict in package-lock.json
git checkout main -- package-lock.json    # take main's lock file (or: git checkout --theirs ...)
npm install                         # re-apply my package.json changes on top
git add package-lock.json
git merge --continue
```

- If `package.json` conflicted too, resolve that first and then regenerate the lock file.
- Last resort for a corrupted tree: delete `node_modules` and run `npm ci`. Deleting the lock file as well will re-resolve everything and upgrade all transitive dependencies, so only do that on purpose.
- Update on purpose: `npm update` (within ranges), `npm install pkg@latest`, then run the tests and commit the lock file.

## Supply chain notes
- The `integrity` hashes detect tampering after publishing, not a malicious new release you pulled in on purpose.
- Review dependency bumps (Dependabot or Renovate PRs), run `npm audit`, consider `--ignore-scripts` for untrusted packages, and prefer exact pins for critical tools.

## What to say in the interview
"`package.json` expresses ranges; `package-lock.json` pins the exact resolved version, source and integrity hash of every package including transitive ones. Without it, two installs on different days can differ and I get 'works on my machine' bugs or even a compromised release. I commit it for applications, use `npm install` locally to change dependencies and `npm ci` in CI and Docker for a fast, exact install that fails if the files disagree. For merge conflicts I take one side and regenerate with `npm install` rather than editing by hand."

## Common mistakes
- Gitignoring the lock file.
- Using `npm install` in CI, which can silently change the tree.
- Committing a change to `package.json` without the matching lock file, so `npm ci` fails.
- Mixing package managers (both `package-lock.json` and `yarn.lock`), so people install different trees.
- Hand resolving conflict markers inside the lock file.
- Deleting the lock file to "fix" a problem and then shipping an uncontrolled mass upgrade.

## Common follow-up questions
- Commit the lock file for a library or not?
- How do you resolve a conflict in the lock file?
- What does the integrity hash protect against?
- How do pnpm and yarn handle lock files and installs?
- What is `npm ci` doing that `npm install` does not?
