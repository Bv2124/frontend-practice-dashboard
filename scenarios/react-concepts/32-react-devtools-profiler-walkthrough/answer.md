# React DevTools Profiler walkthrough

**The React DevTools Profiler records every commit (React update) during an interaction and shows which components rendered, how long each took, and why.** You use it to find unnecessary or expensive re-renders before you optimise anything.

## Analogy
A flight recorder for your UI. You do not guess why the plane shook; you replay the recording and look at which system acted at which second.

## Step by step

```mermaid
flowchart LR
  A[Reproduce the slow interaction] --> B[Enable Record why each component rendered]
  B --> C[Start recording]
  C --> D[Do ONE interaction]
  D --> E[Stop recording]
  E --> F[Read commits, Ranked, Flamegraph]
  F --> G[Find the slow or needless render]
  G --> H[Fix]
  H --> I[Record again and compare]
```

| Step | What you do | Why |
|---|---|---|
| 1. Install | React DevTools browser extension (or standalone for React Native). Open DevTools, tab **Profiler** | The Profiler only exists in React DevTools |
| 2. Build mode | Use a development build, or a production **profiling** build (`react-dom/profiling` alias in your bundler). Normal production builds strip the Profiler | Dev builds are slower than prod, so absolute numbers are inflated: compare **relative** values |
| 3. Settings (gear icon) | Tick **Record why each component rendered while profiling**. Optionally hide commits below a threshold | Gives the "why" in the side panel |
| 4. Record | Click the round **Record** button, do ONE interaction (type one letter, click once), click **Stop** | A short profile is easy to read |
| 5. Pick a commit | Bars at the top are **commits**. Taller and yellow/orange means slower. Use arrows to step through them | One keystroke can cause several commits |
| 6. Flamegraph | Each bar is a component; width is the time it (and its subtree) took. Grey means it did **not** render in this commit | Shows which part of the tree rendered |
| 7. Ranked | Same commit as a sorted list, slowest component first | Quickly finds the most expensive component |
| 8. Select a component | Right panel: "Rendered at...", **Why did this render?** (props changed, state changed, hooks changed, parent rendered, context changed), render duration | Turns guessing into facts |
| 9. Timeline (newer versions) | Shows scheduling, suspending and updates over time | Useful for Suspense and transitions |
| 10. Fix and repeat | Apply one change, record the same interaction, compare | Prove the improvement |

## Reading the chart
- **Colour scale**: cool colours (blue, green) are fast; warm (yellow, orange) are slow relative to the other components in that commit. Grey: did not render.
- **Render duration** vs **actual vs base duration**: *actual duration* is time spent rendering this commit; *base duration* is the estimated worst case if nothing were memoized. A big gap means memoization is working.
- Two numbers per commit: how long React took, and when it committed. Compare with the browser Performance panel for paint and layout costs, which the React Profiler does not show.

## Typical findings and fixes

| Finding in Profiler | Likely cause | Fix |
|---|---|---|
| Hundreds of list rows render on each keystroke, "parent rendered" | Input state lives above the list | Move state down, or `React.memo` the row with stable props |
| "Props changed" every time, though values look equal | New object, array or function each render | `useMemo`, `useCallback`, or move constants out of the component |
| One component takes 80 ms | Heavy calculation during render | `useMemo`, move work out, virtualise the list, `useDeferredValue` |
| Whole app renders when a context value changes | One big context with an unstable value | Split contexts, memoize the value, use selectors (Zustand) |
| Many small commits for one click | State updates not batched or cascading effects | Merge state, remove effect-driven setState |

```jsx
// Profile first. Only then add memo where the Profiler shows wasted work.
const Row = React.memo(function Row({ item, onSelect }) { /* ... */ });
const handleSelect = useCallback((id) => select(id), []);
```

## Complementary tools
- `<Profiler id="List" onRender={fn}>` component: log render timings in code (works in profiling builds).
- Highlight updates when components render (DevTools setting) for a quick visual hint.
- Browser Performance panel for long tasks, layout and paint; Lighthouse and Web Vitals for user-level metrics.

## What to say in the interview
"I reproduce the slow interaction, open the React DevTools Profiler, enable 'Record why each component rendered', record just that one interaction and look at the commits. In Ranked I find the slowest components and in the side panel I read why they rendered, for example parent rendered or props changed. Then I fix the specific cause, such as moving state down, memoizing a row with stable props, or virtualising the list, and record again to confirm the numbers dropped. I do this on a dev or profiling build and compare relative numbers, because dev is slower than production."

## Common mistakes
- Optimising from a hunch with no profile.
- Profiling the whole session instead of one interaction.
- Trusting absolute times from a dev build.
- Sprinkling `memo` everywhere. It has a cost and does nothing when props change every render.
- Ignoring non-React costs (layout, images, network) that the React Profiler does not show.
- Forgetting StrictMode double-renders in dev when counting renders.

## Common follow-up questions
- What does "Highlight updates when components render" do?
- How do you read a profile that includes Suspense or transitions?
- How would you profile in production safely?
- What does the React Compiler automate, and does it replace profiling?
