# useState: a like button

Finish `LikeButton` in `LikeButton.jsx`. The markup is ready; you add the state and the click handlers. The tests in `LikeButton.test.jsx` are given.

| Action | Result |
|---|---|
| first render | text `Likes: 0` and a button named `Like` |
| click `Like` | `Likes: 1` and the button is now named `Unlike` |
| click `Unlike` | back to `Likes: 0` and the button is named `Like` again |
| click `Super like (+3)` | adds 3 likes: one click, `Likes: 3` |
| two `<LikeButton />` on a page | each has its own count |

The **Super like** handler must call the state setter three times in one click, using the **functional update** form.

## Syntax you need

```jsx
import { useState } from "react";

function Clicker() {
  const [clicks, setClicks] = useState(0);   // [value, setter] = useState(initial)
  return <button onClick={() => setClicks(clicks + 1)}>{clicks}</button>;
}
```

When the next value depends on the previous one, pass a function to the setter. React hands you the latest value:

```jsx
setClicks((c) => c + 1);
setClicks((c) => c + 1);   // two calls in one handler really add 2
```

A boolean toggle: `setOpen((o) => !o)`.

## How it is checked

- starts at `Likes: 0` with a `Like` button
- one click gives `Likes: 1` and the button text flips to `Unlike`
- a second click undoes it
- `Super like (+3)` adds exactly 3 (this fails with `setLikes(likes + 1)`)
- two instances keep separate state
