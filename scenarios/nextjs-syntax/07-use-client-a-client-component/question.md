# 'use client': a client component

In the App Router every component is a **server component** by default. A component that needs state or click handlers must be a **client component**. Edit `LikeButton.jsx` (in a real app: `app/like-button.tsx`) and make the tests in `LikeButton.test.jsx` pass.

## Requirements
- Add the `"use client"` directive as the **first statement** of the file (comments before it are fine).
- Keep a number of likes in state with `useState(0)`.
- Show it as `Likes: <n>` in a paragraph.
- A button named `Like` adds one like per click.

## Syntax you need
The directive is a string statement at the very top of the file:

```tsx
"use client";

import { useState } from "react";

export default function Toggle() {
  const [on, setOn] = useState(false);
  return <button onClick={() => setOn((v) => !v)}>{on ? "On" : "Off"}</button>;
}
```

- `useState(initial)` returns `[value, setter]`.
- When the new state depends on the old one, pass a function: `setCount((n) => n + 1)`.
- `"use client"` must come **before any import**. Without it, hooks and `onClick` fail in a server component.

## How it is checked
Four tests run in jsdom:
1. The test reads `LikeButton.jsx` with `node:fs` and checks that, after leading comments, the file starts with `"use client"`.
2. It starts at `Likes: 0`.
3. One click on the `Like` button shows `Likes: 1`.
4. Three clicks show `Likes: 3`.
