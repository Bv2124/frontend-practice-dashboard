# Conditional rendering

Finish `Inbox` in `Inbox.jsx`. It receives `user` (an object or `null`) and `unread` (a number). The tests in `Inbox.test.jsx` are given.

```jsx
<Inbox user={{ name: "Sam", isAdmin: true }} unread={3} />
<Inbox user={null} unread={0} />
```

| Input | Output |
|---|---|
| `user` is `null` | only `Please sign in` and nothing else (early return) |
| `user` is `{ name: "Sam" }` | an `<h2>` that says `Welcome, Sam` |
| `unread` is `3` | a paragraph `You have 3 unread messages` and a `<span className="badge">` with `3` |
| `unread` is `0` | a paragraph `No new messages`, NO badge, and no stray `0` anywhere |
| `user.isAdmin` is true | a link `Admin panel` pointing to `/admin` (others do not see it) |

Use all three tools once: an **early return**, a **ternary**, and **`&&`**.

## Syntax you need

Early return: stop rendering when there is nothing to show.

```jsx
if (!cart) return <p>Loading...</p>;
```

Ternary for either/or, `&&` for show-or-nothing:

```jsx
{items.length > 0 ? <List items={items} /> : <p>Empty</p>}
{isNew && <span>New!</span>}
```

The `0 &&` trap: `&&` returns the left side if it is falsy, and React prints the number `0`.

```jsx
{count && <b>{count}</b>}      // count = 0 prints a lonely 0
{count > 0 && <b>{count}</b>}  // count = 0 prints nothing
```

## How it is checked

- signed out: `Please sign in` and no greeting
- signed in: `Welcome, <name>` heading
- the admin link exists only for admins
- the unread text switches between `You have N unread messages` and `No new messages`
- with `unread={0}` the page contains no `0` character at all
