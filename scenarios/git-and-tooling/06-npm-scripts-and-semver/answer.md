# npm scripts and semver

**Semantic versioning (semver) encodes the kind of change in the version number `MAJOR.MINOR.PATCH`, and npm version ranges use it to decide which upgrades are allowed automatically.** npm scripts are named shell commands in `package.json` that run with your local `node_modules/.bin` on the PATH.

## Analogy
Semver is like **a product label that tells you how risky an upgrade is**: PATCH is "same product, bug fixed", MINOR is "new buttons, old ones still work", MAJOR is "new model, the plug may not fit". The caret and tilde are how you tell the shop how much of an upgrade you accept without asking you first.

## Semver

| Part | Increment when | Example |
|---|---|---|
| MAJOR | breaking change to the public API | 1.9.4 to 2.0.0 |
| MINOR | new backwards compatible feature | 1.8.0 to 1.9.0 |
| PATCH | backwards compatible bug fix | 1.9.3 to 1.9.4 |

Pre-release: `2.0.0-beta.1`, `1.5.0-rc.0` (lower than 2.0.0 and never matched by a normal range).

### Range symbols
| Range | Meaning | Allows |
|---|---|---|
| `1.7.2` | exact | only 1.7.2 |
| `~1.7.2` | patch updates | `>=1.7.2 <1.8.0` |
| `^1.7.2` | minor and patch updates | `>=1.7.2 <2.0.0` |
| `^0.3.2` | for 0.x the caret locks the minor | `>=0.3.2 <0.4.0` |
| `^0.0.3` | for 0.0.x it locks the patch | only 0.0.3 |
| `*` or `latest` | anything | everything (avoid) |
| `>=18` | at least | 18 and up |

Answer to the question's table:

| Version | `^1.7.2` | `~1.7.2` | `^0.3.2` |
|---|---|---|---|
| 1.7.9 | yes | yes | no |
| 1.8.0 | yes | no | no |
| 2.0.0 | no | no | no |
| 0.3.9 | no | no | yes |
| 0.4.0 | no | no | no |

Caret is the npm default when you run `npm install pkg`. In theory every MINOR is safe. In practice not every author follows semver, which is why a lock file matters (see the package-lock scenario).

## Dependency types
| Field | Installed for | Use for |
|---|---|---|
| `dependencies` | everyone who installs the package, and in production | code that runs at runtime (react, axios) |
| `devDependencies` | only when working on the project | build, test, lint tools (vite, vitest, eslint) |
| `peerDependencies` | the host app must provide it | plugins and libraries that must share one copy with the app (a React component library needs `react` from the app) |
| `optionalDependencies` | installed if possible | platform specific binaries |

For a deployed web app bundled by Vite the distinction mostly matters for server installs (`npm ci --omit=dev`) and for libraries you publish.

## npm scripts

```json
"scripts": {
  "dev": "vite",
  "build": "tsc --noEmit && vite build",
  "prebuild": "npm run lint",
  "postbuild": "node scripts/report-size.js",
  "test": "vitest run",
  "test:watch": "vitest",
  "lint": "eslint ."
}
```

- `npm run build` runs, in order: **`prebuild`**, **`build`**, **`postbuild`**. Any `pre` or `post` prefix on a script name acts as a hook. If one fails, the rest do not run.
- `npm test`, `npm start`, `npm stop` and `npm restart` can be run without the word `run`. Custom names need `npm run <name>`.
- `npm run` finds `vite` and `eslint` because `node_modules/.bin` is added to the PATH, so you do not install tools globally.
- Pass extra arguments after `--`: `npm test -- --coverage` or `npm run dev -- --port 4000`.
- Chain with `&&` (sequential, portable). Use `npm-run-all` or `concurrently` for parallel tasks, `cross-env` for env variables across Windows and macOS.
- Install lifecycle: `preinstall`, `install`, `postinstall`, `prepare` (runs after `npm install` and before `npm publish`, the standard place for `husky`). Be careful with `postinstall`: it also runs for consumers of your package.
- `npx <tool>` runs a binary from the local install, or downloads and runs it once without adding it.

## Everyday commands
```bash
npm install react-query            # add (^ range, updates package.json and the lock file)
npm install -D vitest              # add as devDependency
npm install -E zod                 # add with an exact version
npm ci                             # clean install exactly from package-lock.json (CI)
npm outdated                       # show current, wanted (within range), latest
npm update                         # update within ranges (lock file changes)
npm install pkg@latest             # cross a major version on purpose
npm audit                          # known vulnerabilities
npm audit fix                      # apply safe fixes
npm ls react                       # why is this package here and which versions?
npm explain react                  # why is it installed
npm version minor                  # bump 2.4.1 to 2.5.0, commit and tag v2.5.0
npm publish                        # publish the package
```

## Releasing with semver
```bash
npm version patch   # 2.4.1 -> 2.4.2   (bug fix)
npm version minor   # 2.4.1 -> 2.5.0   (new feature, backwards compatible)
npm version major   # 2.4.1 -> 3.0.0   (breaking change)
```
Combine with Conventional Commits (`fix:`, `feat:`, `feat!:`) and tools like `semantic-release` or `changesets` to compute the bump and the changelog automatically.

## What to say in the interview
"Semver is MAJOR.MINOR.PATCH: breaking changes, features, fixes. The caret allows minor and patch updates, the tilde only patches, and for 0.x versions the caret is stricter because anything can change. npm scripts are shell commands in `package.json`, with `node_modules/.bin` on the PATH and `pre` and `post` hooks, so `npm run build` runs `prebuild`, `build`, `postbuild`. I keep runtime code in `dependencies`, tooling in `devDependencies`, use `npm ci` in CI, and update with `npm outdated` and small, tested upgrade PRs."

## Common mistakes
- Believing caret versions are always safe. Authors sometimes break minors.
- Putting build tools in `dependencies`, or runtime libraries in `devDependencies` and breaking a production install.
- Forgetting that `^0.x` does not allow the next minor.
- Using `npm install` in CI instead of `npm ci`.
- Installing tools globally so that "it works on my machine".
- Long, unreadable one line scripts. Move logic to a file in `scripts/`.
- Using Unix only syntax (`rm -rf`, `VAR=1 cmd`) in scripts that Windows users run. Use `rimraf` and `cross-env`.

## Common follow-up questions
- What does `^1.2.3` allow? And `~1.2.3`? And `^0.2.3`?
- `npm install` versus `npm ci` versus `npx`?
- `dependencies` versus `devDependencies` versus `peerDependencies`?
- How do you update dependencies safely in a big project?
- What are the `prepare` and `postinstall` scripts for?
