# A mini stack navigator with params

**A stack navigator keeps an ordered list of screens: `navigate` pushes one on top, `goBack` pops it, and only the top screen is shown.** Params are just data attached to each route entry so the next screen knows what to display.

## Analogy
A **stack of plates** or a pile of papers on a desk. A new page goes on top (`navigate`), the Back button removes the top page and reveals the one below (`goBack`). You can only read the top page, and the page at the very bottom cannot be removed.

## Key points
- State is an array: `[{ name: "List" }, { name: "Detail", params: { id: 2 } }]`. Top = last item.
- `navigate` and `goBack` must create **new arrays** (`[...s, x]`, `s.slice(0, -1)`), never `push` / `pop` on state.
- Screens receive `navigation` (actions) and `route` (`name`, `params`) as props, the same shape as React Navigation.
- Params are serialisable data (ids, strings), not functions or big objects. The detail screen should load by `id`. That keeps deep links and state restore possible.
- The header shows a Back control only when there is something to go back to (`stack.length > 1`).
- Real libraries:
  - **`@react-navigation/native`** with **`@react-navigation/native-stack`**: `createNativeStackNavigator()`, `<Stack.Screen name="Detail" component={Detail} />`, `navigation.navigate("Detail", { id })`, `route.params.id`, `navigation.goBack()`. Uses native screens, animations, the Android back button and gestures.
  - **Expo Router** (built on React Navigation): file based. `app/index.tsx` and `app/product/[id].tsx` are the screens; `router.push("/product/2")` or `<Link href="/product/2">`, `useLocalSearchParams()` reads `id`, `router.back()` goes back, `router.replace` swaps without adding history. A `_layout.tsx` with `<Stack />` is the navigator.
- `navigate` to a screen already in the stack may go back to it in React Navigation; `push` always adds a new one.

## What to say in the interview
"I model the stack as an array of route objects in state. `navigate` pushes `{ name, params }`, `goBack` pops but never removes the root, and the navigator renders `screens[top.name]` with `navigation` and `route` props. The header shows Back only when the stack is longer than one. That is the core of React Navigation's native stack, which adds native screen containers, animations, gestures and deep links. In Expo Router the file system defines the routes and I use `router.push` and `useLocalSearchParams`."

## Common mistakes
- Mutating the array (`stack.push(...)`) so React does not re-render.
- Using `useState` for the *current screen name* only, which loses the history so Back cannot work.
- Allowing `goBack` on the root, which leaves an empty stack and a crash.
- Passing functions or whole objects as params (not serialisable, stale data).
- Showing a Back button on the first screen.
- Forgetting each screen instance should have its own state (key by stack index if needed).

## Syntax cheat sheet
```jsx
// the idea (this exercise)
const [stack, setStack] = useState([{ name: initialRoute }]);
const navigate = (name, params) => setStack((s) => [...s, { name, params }]);
const goBack = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));

// React Navigation (native-stack)
<Stack.Navigator initialRouteName="List">
  <Stack.Screen name="List" component={List} />
  <Stack.Screen name="Detail" component={Detail} options={{ title: "Product" }} />
</Stack.Navigator>
navigation.navigate("Detail", { id: 2 });   // const { id } = route.params;

// Expo Router
router.push({ pathname: "/product/[id]", params: { id: "2" } });  // const { id } = useLocalSearchParams();
```
Why: the real tools are this same stack of `{ name, params }`, wrapped with native behaviour.

## Common follow-up questions
- What are `replace`, `popToTop` and `reset`? (swap the top, pop to root, rewrite the stack)
- How do tabs and stacks nest? (a tab navigator whose screens are stacks)
- How does deep linking choose the stack? (a `linking` config / Expo Router URLs build the stack)
- Why keep params small? (serialisable, restorable, easy to type)
