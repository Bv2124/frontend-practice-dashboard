# Profiler measurement

**Performance work starts with measuring.** React's `<Profiler>` (and the DevTools Profiler tab) tells you which components render, how often, and how long each commit takes, so you optimise the real bottleneck and not a guess.

## Analogy
A **doctor with a thermometer**. You do not prescribe medicine because the patient "looks warm". You measure, treat, and measure again to see if the fever dropped.

## Key points
- `<Profiler id="Name" onRender={cb}>` wraps a subtree. After each commit of that subtree React calls `cb(id, phase, actualDuration, baseDuration, startTime, commitTime)`.
  - `phase`: `"mount"`, `"update"` or `"nested-update"`.
  - `actualDuration`: ms spent rendering this commit (shows the benefit of memoisation).
  - `baseDuration`: estimated ms to render the whole subtree **without** any memoisation (the worst case).
- Never call `setState` in `onRender` for the same tree: that triggers a new commit, which calls `onRender`, and so on. Store in a ref and display later.
- The Profiler is a **development** tool: it adds overhead and is disabled in production builds (unless you use the profiling build).
- Typical workflow: record an interaction, look at the flamegraph and ranked chart, find the slowest or most frequent component, use "Why did this render?" in DevTools, apply one fix, record again.
- Common fixes found this way: `React.memo` on a component that re-renders for nothing, `useMemo` for an expensive calculation, moving state down, virtualising a long list, `useDeferredValue` or `useTransition` for heavy updates.
- Pair it with the browser **Performance** panel for non-React work (layout, long tasks) and with real user metrics (INP) in production.
- Use the same interaction and the same number of runs before and after. One run is noise; compare averages.

## What to say in the interview
"I would not guess. I record the slow interaction in the React DevTools Profiler, or wrap suspect subtrees in `<Profiler>`, and read `actualDuration` and the commit counts. Here that shows Sidebar re-rendering on every keystroke for no reason and an expensive calculation running on every render. I fix those with `memo` and `useMemo`, and measure again to prove the numbers dropped, rather than assuming."

## Common mistakes
- Optimising without measuring (premature optimisation, often adding complexity for nothing).
- Calling `setState` inside `onRender`.
- Measuring in a production build with no profiling support, or in StrictMode and forgetting it renders twice in development.
- Wrapping everything in `memo` and `useMemo` and never checking if it helped.
- Judging by a single noisy run.
- Confusing "renders often" with "renders slowly": a cheap component that renders 100 times may not matter.

## Common follow-up questions
- What does `baseDuration` tell you compared to `actualDuration`?
- How do you profile a production issue you cannot reproduce locally?
- What is a long task, and how does it relate to INP?
- How do you decide between memoising and restructuring components?
