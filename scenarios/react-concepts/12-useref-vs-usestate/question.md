# useRef vs useState

Three small widgets show where each tool belongs.

1. **State counter vs ref counter.** Both count button clicks. Each shows how many times it rendered.
2. **Stopwatch.** Start/Stop with `setInterval`. The interval id must survive between renders.
3. **Focus input.** A button that focuses the input.

## Your task
1. Predict: click the **ref** button 3 times. What does the screen show? What does the console show? Then click **Force re-render**.
2. The Stopwatch starter keeps its interval id in a plain variable. Click **Start**, wait for a few seconds, then click **Stop**. Why does it not stop? Fix it with `useRef`, and clear the interval when the component unmounts.
3. Implement `focusInput` with a ref to the `<input>`.

## What you should observe (solution)
| Widget | Action | Result |
|---|---|---|
| State counter | click 3x | shows `3`, renders `4` |
| Ref counter | click 3x | screen still `0`, renders `1`, console logs `3` |
| Ref counter | click **Force re-render** | screen now shows `3`, renders `2` |
| Stopwatch | Start, wait, **Stop** | stops; clicking Start twice does not speed it up |
| Focus input | click **Focus** | the cursor is in the input |
