# Vite vs Webpack

**Webpack bundles your whole app before the dev server can serve it; Vite serves your source as native ES modules and only transforms files when the browser asks for them.** Both produce an optimised, bundled build for production. Vite's advantage is dev speed and much simpler config; Webpack's is flexibility and a very mature ecosystem.

## Analogy
Webpack is a **restaurant that cooks the whole menu before opening**: the first customer waits, but everything is ready afterwards. Vite is a **kitchen that cooks each dish when it is ordered** (and keeps the pre-chopped basics, the dependencies, ready in the fridge). Opening is instant and each order is quick. For the banquet (production), both kitchens prepare everything in advance and package it.

## What a bundler does
- Resolves `import` / `require` into a dependency graph.
- Transforms code: JSX, TypeScript, modern syntax, CSS modules, images.
- Bundles, splits into chunks, tree shakes unused exports, minifies.
- Adds content hashes to file names for long term caching.
- Provides a dev server with hot module replacement (HMR).

## How they work

```mermaid
flowchart TB
  subgraph WD["Webpack dev"]
    W1[Entry file] --> W2[Crawl and transform ALL modules]
    W2 --> W3[Bundle in memory]
    W3 --> W4[Dev server is ready]
  end
  subgraph VD["Vite dev"]
    V0[Dev server starts at once] --> V1[Browser requests index.html]
    V1 --> V2[Browser requests each module as native ESM]
    V2 --> V3[Vite transforms only that file on demand with esbuild or SWC]
  end
```

- **Dev, Vite:** dependencies in `node_modules` are pre-bundled once with esbuild (converting CommonJS to ESM and collapsing hundreds of tiny files like lodash-es into one). Your source files are served unbundled and cached. HMR only invalidates the changed module and its importers, so update time does not grow with app size.
- **Dev, Webpack:** it must build the whole graph first, so start time grows with the app. HMR is fine but rebuilds affected parts of the bundle. Persistent caching (`cache: { type: 'filesystem' }`) and `swc-loader` or `esbuild-loader` help a lot.
- **Production, Vite:** Rollup does the bundle (Vite is moving to Rolldown, a Rust based Rollup compatible bundler), with code splitting, CSS extraction, asset hashing and tree shaking by default.
- **Production, Webpack:** its own pipeline with `splitChunks`, `TerserPlugin`, loaders and plugins. Very configurable.

## Comparison
| | Vite | Webpack |
|---|---|---|
| Cold start | near instant | grows with app size |
| HMR | very fast, independent of size | slower on big apps |
| Config | small, sensible defaults | verbose, many loaders and plugins |
| Production bundler | Rollup (Rolldown coming) | Webpack |
| Ecosystem | large and growing, Rollup compatible plugins | the largest, every edge case solved |
| Module federation / micro frontends | via plugins (`@module-federation/vite`) | built in since Webpack 5 |
| Non-ESM / legacy code | needs care (CommonJS, global variables) | handles it well |
| Dev vs prod differences | different pipelines (unbundled dev, bundled prod) | same pipeline |
| Frameworks | React, Vue, Svelte, Solid, Astro, Remix and others | Next.js (Webpack and Turbopack), CRA (deprecated), Angular CLI (moved to esbuild/Vite) |

## Minimal config
```js
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:4000' } },
  build: { sourcemap: true },
});
```

```js
// webpack.config.js (roughly the same app)
module.exports = {
  entry: './src/index.jsx',
  module: { rules: [{ test: /\.jsx?$/, use: 'babel-loader', exclude: /node_modules/ },
                    { test: /\.css$/, use: ['style-loader', 'css-loader'] }] },
  plugins: [new HtmlWebpackPlugin({ template: './public/index.html' })],
  devServer: { hot: true, port: 3000, proxy: [{ context: ['/api'], target: 'http://localhost:4000' }] },
};
```

## When to choose which
- **New project:** Vite (or a framework such as Next.js that bundles for you). It is the default for React, Vue and Svelte starters.
- **Existing large Webpack app that works:** do not migrate for fashion. Migrate if developer experience pain is measurable (slow starts, slow HMR) and the app is mostly modern ESM.
- **Webpack still wins when:** you rely on module federation and its tooling, many custom loaders, unusual asset pipelines, or legacy CommonJS only code.
- **Tip:** a cheaper first step is to speed up Webpack with the filesystem cache, `swc-loader` and `thread-loader`, or move to Rspack, a Rust Webpack compatible bundler.

## Migration outline (Webpack to Vite)
1. Install `vite` and `@vitejs/plugin-react`; create `vite.config.js`.
2. Move `index.html` to the project root and add `<script type="module" src="/src/index.jsx">`.
3. Replace `process.env.X` with `import.meta.env.VITE_X` and rename variables with the `VITE_` prefix.
4. Recreate aliases (`resolve.alias`), proxy and public path settings.
5. Replace loaders: CSS, SVG (`vite-plugin-svgr`), images and `require()` calls become `import`.
6. Rename files containing JSX to `.jsx`, or configure esbuild to treat `.js` as JSX.
7. Fix dependencies that are CommonJS only or rely on Node globals (`global`, `Buffer`).
8. Update scripts: `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`.
9. Compare bundle sizes and run the full test and E2E suite. Do it in a branch with both configs side by side first.

## What to say in the interview
"Both tools take modules and produce an optimised build. Webpack bundles everything before serving in development, so start time grows with the app. Vite serves native ES modules, pre-bundles dependencies with esbuild, and transforms files on request, so starts are instant and HMR stays fast. In production Vite uses Rollup, so output is comparable. I would use Vite for new projects. For an old Webpack app I would measure the pain first, and I would keep Webpack where I need module federation or very custom loaders."

## Common mistakes
- Saying "Vite does not bundle". It does in production, only the dev server is unbundled.
- Assuming dev and production behave identically in Vite. They use different pipelines, so always test `vite build` and `vite preview`.
- Forgetting the `VITE_` prefix: other env variables are not exposed to the client.
- Migrating without checking that dependencies are ESM friendly.
- Importing a huge library with deep imports in dev and wondering why the first load fires hundreds of requests.

## Common follow-up questions
- Why is Vite's dev server fast, and what does pre-bundling do?
- What is tree shaking and what does a library need for it?
- What are Turbopack, Rspack, esbuild and SWC and how do they relate?
- How do you analyse and reduce bundle size? (visualizer plugins, dynamic `import()`, code splitting)
- How would you serve an app that must support old browsers? (`@vitejs/plugin-legacy`, browserslist, Babel)
