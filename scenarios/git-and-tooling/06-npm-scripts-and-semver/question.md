# npm scripts and semver

You open an unfamiliar project and see this in `package.json`:

```json
{
  "name": "shop-ui",
  "version": "2.4.1",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "prebuild": "npm run lint",
    "test": "vitest run",
    "lint": "eslint .",
    "postinstall": "husky"
  },
  "dependencies": { "react": "^18.3.1", "axios": "~1.7.2", "zod": "3.23.8" },
  "devDependencies": { "vite": "^5.4.0", "left-pad-lite": "^0.3.2" },
  "peerDependencies": { "react-dom": ">=18" }
}
```

## Task
1. Explain what semantic versioning promises and what the version prefix symbols (`^`, `~`, exact) allow. For each of these ranges, list which of the following versions would be accepted: `1.7.9`, `1.8.0`, `2.0.0`, `0.3.9`, `0.4.0`.
   - `^1.7.2`, `~1.7.2`, `^0.3.2`
2. What happens when you run `npm run build`? In which order do the scripts run?
3. How do `dependencies`, `devDependencies` and `peerDependencies` differ?
4. Name the commands you use to add, update, audit and release a package version.

## What a good answer covers
- MAJOR.MINOR.PATCH meaning, caret versus tilde, the 0.x exception, pre-releases.
- Lifecycle hooks `pre<script>` and `post<script>`, how binaries in `node_modules/.bin` are found, passing arguments with `--`.
- Practical commands: `npm outdated`, `npm update`, `npm audit`, `npm version`.
