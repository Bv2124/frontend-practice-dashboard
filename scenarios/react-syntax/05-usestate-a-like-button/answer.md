# useState: a like button

**`useState` gives a component memory: it returns the current value and a setter, and calling the setter re-renders with the new value.** When the new value depends on the old one, pass a function (`n => n + 1`) so React gives you the latest value.

## Analogy
State is a **whiteboard in a classroom**. Everyone looks at it each lesson (render). Changing it means walking up and writing a new number, then the next lesson shows it. A normal variable is a note in your pocket: nobody sees it and it is lost after the lesson.

## Key points
- `const [likes, setLikes] = useState(0)`: the argument is only used on the first render.
- Never mutate: not `likes++`. Always call the setter.
- Setting state is **asynchronous / batched**: the variable you hold in this render does not change.
- Functional update `setN(n => n + 1)` is the safe form when you use the previous value or call the setter several times.
- Each component instance has its own state.
- Booleans toggle with `setFlag(f => !f)`.

## What to say in the interview
"State is data that changes over time and should re-render the UI. I read it from `useState` and only change it through the setter. If the next value depends on the previous one I use the functional form, because the value in my closure is a snapshot of this render, so `setN(n + 1)` twice still adds one."

## Common mistakes
- `likes++` or `likes = likes + 1` (no re-render, mutates the snapshot).
- `setLikes(likes + 1)` several times in a row, expecting `+3`.
- Reading state right after setting it and expecting the new value.
- Storing derived data in state (a label that can be computed from `liked`).

## Syntax cheat sheet
```jsx
const [likes, setLikes] = useState(0);
const [liked, setLiked] = useState(false);

setLiked((l) => !l);                          // toggle
setLikes((n) => (liked ? n - 1 : n + 1));     // depends on previous: functional update
setLikes((n) => n + 1);                       // call it 3 times -> +3
<button onClick={handleLike}>{liked ? "Unlike" : "Like"}</button>
```
Why: the functional form always receives the latest queued value, so several updates in one event add up.

## Common follow-up questions
- What is the difference between `useState` and a plain `let` variable?
- When is the setter batched? (React 18 batches inside every event, timeout and promise)
- How do you update an object or array in state without mutating it?
