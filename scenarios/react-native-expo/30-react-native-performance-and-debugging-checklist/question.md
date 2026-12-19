# React Native performance and debugging checklist

Users report that the product list "stutters" on older Android phones, a screen takes two seconds to appear, and the app feels slow on first open. It feels fine on your simulator in development mode.

**Your task:** give a structured checklist to find and fix the problems, naming the tools you would use.

## What a good answer covers
- Diagnose first: **JS thread vs UI thread** jank, measure in a **release build** on a real mid-range device, **Perf Monitor** FPS counters.
- **Lists**: `FlatList` tuning (`keyExtractor`, `getItemLayout`, `windowSize`, `initialNumToRender`, `removeClippedSubviews`), memoised rows, **FlashList**.
- **Re-renders**: `React.memo`, `useCallback`, `useMemo`, React DevTools Profiler (and the React Compiler where available).
- **Images**: `expo-image`, caching, correct sizes, placeholders.
- **Animation**: Reanimated worklets on the UI thread, native driver, avoid animating layout via state.
- Avoiding heavy work on the JS thread; **Hermes** sampling profiler; **bundle size** and startup (lazy loading, removing dependencies).
- Dev vs release, common anti-patterns.
