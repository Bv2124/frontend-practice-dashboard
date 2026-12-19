# Vite vs Webpack

Your team has a six year old React app built with Webpack. Cold start of the dev server takes 70 seconds and a hot update takes 4 seconds. A colleague proposes moving to Vite. A new project is also about to start and nobody is sure what to pick.

## Task
1. Explain what a bundler does and why we need one.
2. Explain how Webpack and Vite work differently in development and in production.
3. Compare them (speed, config, ecosystem, features, maturity).
4. Say when you would still choose Webpack and when Vite.
5. Outline how you would migrate the old app, including the risks.

## What a good answer covers
- Bundle-first (Webpack) versus serve-native-ESM (Vite) in dev.
- Production builds: Rollup in Vite (Rolldown is coming), Webpack's own pipeline, and what both do (minify, split, tree shake, hash filenames).
- Honest trade-offs, not "Vite is always better".
- Practical migration steps: `index.html`, env variables, aliases, CommonJS dependencies, loaders and plugins.
