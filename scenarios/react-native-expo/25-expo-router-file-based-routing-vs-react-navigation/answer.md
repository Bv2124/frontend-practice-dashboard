# Expo Router: file-based routing vs React Navigation

**Expo Router maps files in the `app/` folder to screens and URLs, the way Next.js does for the web.** It is built on top of React Navigation, so you still get stacks, tabs and gestures, but the route tree is the file tree and every screen has a URL (and therefore a deep link).

## Analogy
React Navigation is **drawing the building's floor plan by hand in code**: you declare every room and corridor. Expo Router is **a building where the folders are the rooms**: put a file in a folder and the door, the sign and the street address appear on their own.

## Key points

**File tree for the example app**

```
app/
  _layout.tsx            # root layout: providers + <Stack />
  sign-in.tsx            # /sign-in
  (app)/                 # group: no URL segment, the signed-in area
    _layout.tsx          # guards the group, then renders <Tabs />
    (tabs)/
      _layout.tsx        # <Tabs /> definition
      index.tsx          # /            Home tab
      orders.tsx         # /orders      Orders tab
      profile.tsx        # /profile     Profile tab
    product/
      [id].tsx           # /product/42  dynamic route
  +not-found.tsx         # fallback for unknown URLs
```

| File convention | Meaning |
|---|---|
| `index.tsx` | The route for the folder itself |
| `_layout.tsx` | A navigator (Stack, Tabs, Drawer) wrapping all routes in that folder |
| `(group)/` | Organises files and layouts; **not** part of the URL |
| `[id].tsx` | Dynamic segment; `[...rest].tsx` is a catch-all |
| `+not-found.tsx` | 404 screen |

**Navigating and reading params**

```tsx
import { Link, router, useLocalSearchParams } from "expo-router";
import { Pressable, Text } from "react-native";

export function ProductRow({ id }: { id: string }) {
  return (
    <>
      <Link href={`/product/${id}`}>View product</Link>
      <Pressable onPress={() => router.push({ pathname: "/product/[id]", params: { id } })}>
        <Text>Open (imperative)</Text>
      </Pressable>
    </>
  );
}

// app/(app)/product/[id].tsx
export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Text>Product {id}</Text>;
}
```

- `router.push` adds to the stack, `router.replace` swaps the current screen, `router.back()` goes back.
- Use `useLocalSearchParams` (params for this screen, updated only when it is focused) rather than `useGlobalSearchParams` in most screens.
- **Typed routes**: set `"experiments": { "typedRoutes": true }` in `app.json`. Expo generates types so `href="/product/42"` and `params` are checked, and a typo in a path fails at compile time.

**Protected routes: guard in the layout that owns the area**

```tsx
// app/(app)/_layout.tsx
import { Redirect, Slot } from "expo-router";
import { useSession } from "../../src/auth/SessionProvider";

export default function AppLayout() {
  const { session, isLoading } = useSession();
  if (isLoading) return null;                       // keep the splash screen up
  if (!session) return <Redirect href="/sign-in" />; // not signed in
  return <Slot />;
}
```

```mermaid
flowchart TD
  A["App opens, or a deep link arrives"] --> B["Root layout restores session"]
  B --> C{"Session valid?"}
  C -- yes --> D["(app) group renders tabs / product"]
  C -- no --> E["Redirect to /sign-in"]
  E --> F["Sign in succeeds"]
  F --> D
```

Because the guard sits in the group layout, **every** screen inside it (including one opened from a deep link) is protected, not just the ones you remembered to check.

**Comparison**

| | Expo Router | React Navigation (direct) |
|---|---|---|
| Route definition | Files and folders | Navigator components and config in code |
| Deep links | Automatic from the file path | You write a `linking` config |
| Web URLs | Real URLs, shared code | Extra setup |
| Types | Generated typed routes | Hand written param lists |
| Layouts / nesting | Nested `_layout` files | Nested navigators by hand |
| Underlying engine | React Navigation | React Navigation |
| Flexibility | Conventions to follow | Total control |

## What to say in the interview
"Expo Router is React Navigation with file-based conventions on top. The `app/` tree is the route map, `_layout` files define navigators, `(groups)` organise without changing the URL, and `[id]` gives dynamic routes read with `useLocalSearchParams`. I like it because deep links and web URLs come for free, typed routes catch bad hrefs at compile time, and it is easy to see the whole app from the file tree. For auth I put a guard in the layout of the signed-in group that redirects to `/sign-in`, so every screen under it is protected, including ones opened from a link. I would pick plain React Navigation only for an existing app already built that way or when I need a navigation structure the conventions fight."

## Common mistakes
- Guarding each screen separately instead of the group layout, so a deep link reaches an unprotected screen.
- Rendering the wrong screen for a moment while the session loads (show nothing or keep the splash screen until it resolves).
- Treating `(group)` as part of the URL; it is not, so `/(app)/orders` is not what you link to, `/orders` is.
- Passing big objects as params. Params are strings in the URL; pass an id and load the data in the screen.
- Using `router.push` for sign-in success so the back button returns to the login screen; use `router.replace`.

## Common follow-up questions
- How does a modal route work, and how do you present a screen as a modal?
- How do you get the same screen under two tabs (shared routes)?
- How do you handle a link to a screen when the user is signed out, then continue after login?
- What is the difference between `useLocalSearchParams` and `useGlobalSearchParams`?
- How do you test navigation (for example with `expo-router/testing-library`)?
