# React Native performance and debugging checklist

**Find which thread is struggling, measure in a release build on a real device, then fix the biggest cost first.** Most jank comes from too much work on the JS thread (re-renders, big lists, heavy logic) or from the UI thread drawing large, uncached images and complex layouts.

## Analogy
A restaurant with slow service: first work out **whether the kitchen (JS thread) or the waiters (UI thread) are the bottleneck**, then time it during a real dinner rush (a release build on a real device), not while the restaurant is empty (a fast simulator). Only then reorganise the part that is actually slow.

## Key points

**Step 1: diagnose**

| Symptom | Likely thread | First tool |
|---|---|---|
| Taps respond late, JS animation stutters, list scroll blank areas | JS thread | Perf Monitor JS fps, React DevTools Profiler, Hermes profiler |
| Scrolling drops frames though JS fps is fine | UI thread | Perf Monitor UI fps, check images / overdraw / layout |
| Slow screen open / startup | JS bundle, startup work | Hermes profiler, check imports, lazy loading |
| Memory climbing | Images, leaks (listeners, timers) | Native memory profilers, remove leaks |

- Open the **Perf Monitor** (dev menu) to see UI and JS frame rates.
- Test a **release build** (`npx expo run:android --variant release` or an EAS preview build). Dev mode includes warnings, extra checks and unminified code, so it is much slower and can mislead you in both directions.
- Use a **mid-range or older real device**: that is your median user.

```mermaid
flowchart TD
  A["Jank reported"] --> B["Reproduce in release build on real device"]
  B --> C{"Which fps drops in Perf Monitor?"}
  C -- "JS fps" --> D["Profile: React DevTools + Hermes profiler"]
  C -- "UI fps" --> E["Check images, layout, overdraw, native animation"]
  D --> F["Cut re-renders, move work off JS thread, virtualise lists"]
  E --> G["Resize/cache images, simplify views, use Reanimated"]
  F --> H["Re-measure"]
  G --> H
```

**Lists**

```tsx
const renderItem = useCallback(({ item }: { item: Product }) => <ProductRow product={item} />, []);

<FlatList
  data={products}
  renderItem={renderItem}
  keyExtractor={(p) => p.id}                 // stable id, never the index
  getItemLayout={(_, i) => ({ length: ROW_H, offset: ROW_H * i, index: i })} // fixed height rows
  initialNumToRender={8}
  windowSize={7}                              // lower = less memory, more blank risk
  removeClippedSubviews                       // mainly helps on Android
/>;

const ProductRow = React.memo(function ProductRow({ product }: { product: Product }) {
  /* cheap render, no inline heavy work */
  return null;
});
```

- Never use `ScrollView` + `.map` for long lists: it renders everything.
- Keep rows light: no heavy computation or new object / function props each render.
- **FlashList** recycles row views and usually scrolls smoother for large lists; give it an `estimatedItemSize` (or its sizing props for your version).

**Re-renders and memoisation**
- Profile with the React DevTools Profiler: find what re-renders and why.
- `React.memo` for pure rows, `useCallback` / `useMemo` only where they stop a real re-render or an expensive calculation. Keep state close to where it is used; avoid putting fast-changing values in a context that wraps the whole app.
- Where the React Compiler is enabled, it auto-memoises many components, but profile instead of assuming.

**Images**
- Use **`expo-image`**: memory and disk caching, placeholders (blurhash), fade-in, good defaults.
- Serve images sized for display (a 4000 px photo in a 100 px thumbnail wastes memory and decode time); ask your CDN for resized variants.

```tsx
import { Image } from "expo-image";

<Image
  source={{ uri: `${CDN}/p/${id}?w=200` }}
  style={{ width: 100, height: 100 }}
  contentFit="cover"
  placeholder={{ blurhash }}
  cachePolicy="memory-disk"
  transition={150}
/>;
```

**Animation**
- **Reanimated** runs *worklets* on the UI thread, so animations stay smooth even if the JS thread is busy. Animate transform and opacity, not width / height / layout via React state each frame.
- Avoid `setState` on every gesture frame; use shared values.

**Avoid heavy work on the JS thread**
- Move heavy parsing / sorting / filtering of big data off the render path: do it once, paginate, or on the server. Use `InteractionManager.runAfterInteractions` or defer work until after a transition for non-urgent tasks.
- Avoid chatty native calls in loops; batch them.
- Debounce search inputs and avoid logging in hot paths (`console.log` is expensive in dev).

**Startup and bundle size**
- Hermes bytecode already helps startup; keep the work done at app launch small (defer analytics, prefetch).
- Remove heavy or duplicated dependencies; import only what you use; check the bundle with a bundle analyser (for example Expo Atlas).
- Lazy-load rarely used screens; Expo Router can do that for routes.

**Debugging tools**

| Tool | Use |
|---|---|
| Dev menu, Perf Monitor | FPS for UI and JS threads |
| React DevTools | Component tree, Profiler flame graph |
| Hermes sampling profiler / Chrome DevTools | Where JS time goes |
| Native profilers (Android Studio, Xcode Instruments) | UI thread, memory, GPU |
| Expo Atlas / bundle analysis | What is in the bundle |

## What to say in the interview
"I start by identifying whether it is the JS thread or the UI thread, using the Perf Monitor on a release build on a mid-range real device, because dev mode is misleading. For JS thread problems I use the React DevTools Profiler and the Hermes profiler, cut unnecessary re-renders with memoised rows and stable keys, tune `FlatList` or move to FlashList, and move heavy work out of render. For UI thread problems I look at images: `expo-image` with caching and correctly sized assets. For animation I use Reanimated worklets so it runs on the UI thread. For startup I look at bundle size and what runs at launch. Then I re-measure, one change at a time."

## Common mistakes
- Judging performance in dev mode or on a fast simulator.
- Memoising everything blindly instead of profiling.
- Using the array index as `key`, or creating new inline objects/functions that defeat `React.memo`.
- Rendering long lists in a `ScrollView`.
- Loading full-size images into small thumbnails.
- Driving animations with React state instead of shared values / the UI thread.

## Common follow-up questions
- What does `getItemLayout` do, and when can you not use it?
- When is FlashList better than FlatList, and when is it not worth switching?
- How do you find a memory leak in a screen that subscribes to events?
- How would you measure and improve app startup time?
- What does the React Compiler change about `useMemo` and `useCallback`?
