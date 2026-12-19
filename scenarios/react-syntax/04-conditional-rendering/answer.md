# Conditional rendering

**In React you decide what to render with plain JavaScript: an `if` with an early return, a ternary, or `&&` inside the JSX.** There is no special template syntax, just expressions.

## Analogy
It is a **bouncer with three tricks**: send you home right away (early return), point you left or right (ternary), or let you in only if you are on the list (`&&`).

## Key points
- Early return for the "nothing to show" case keeps the main JSX flat.
- Ternary `a ? b : c` for either/or; `a && b` for show-or-nothing.
- `false`, `null`, `undefined` and `true` render nothing. **`0` and `NaN` DO render.**
- So with numbers, make the left side a boolean: `items.length > 0 && ...`, or use `Boolean(n)` / `!!n`.
- `if` statements can not live inside `{ }` (they are statements, not expressions).

## What to say in the interview
"I use an early return for guard cases like loading or signed out, a ternary when there are two branches, and `&&` for an optional piece. With numbers I always compare, like `count > 0 &&`, because `0 && <X />` would render a literal 0 on screen."

## Common mistakes
- `{list.length && <List />}` printing `0` for an empty list.
- Nested ternaries three levels deep (extract a variable or a component).
- Returning `undefined` from a component instead of `null` (older React throws).
- Putting an early return **before** a hook call (breaks the rules of hooks).

## Syntax cheat sheet
```jsx
if (!user) return <p>Please sign in</p>;                       // early return
{unread > 0 ? <p>You have {unread} unread messages</p> : <p>No new messages</p>}  // ternary
{user.isAdmin && <a href="/admin">Admin panel</a>}             // && (boolean on the left)
{unread > 0 && <span className="badge">{unread}</span>}        // comparison avoids the 0 trap
```
Why: the left side of `&&` must be a real boolean, because React prints a numeric `0`.

## Common follow-up questions
- What do `null`, `false` and `""` render? (nothing)
- How do you keep the rules of hooks with an early return? (hooks first, return after)
- When would you extract the condition into its own component?
