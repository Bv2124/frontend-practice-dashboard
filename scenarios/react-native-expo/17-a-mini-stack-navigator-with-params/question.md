# A mini stack navigator with params

Build the idea behind React Navigation's stack with plain `useState`. Finish `Navigator.jsx`: it keeps a **stack** of `{ name, params }` routes, renders the top one, hands each screen `navigation` and `route` props and draws a header with a Back button. `App.jsx` (given, do not edit) contains a product list screen and a product detail screen. The tests in `Navigator.test.jsx` are given.

```jsx
<Navigator screens={{ List: ProductList, Detail: ProductDetail }} initialRoute="List" />
```

| Piece | Requirement |
|---|---|
| state | `stack`: array of `{ name, params }`, starting with `[{ name: initialRoute }]` |
| screen props | `navigation = { navigate(name, params), goBack() }` and `route = { name, params }` |
| `navigate(name, params)` | pushes a new route on the stack (new array, no mutation) |
| `goBack()` | pops the top route; does nothing on the first screen |
| rendered screen | the component `screens[name]` of the **top** route |
| header | shows the top route's name as its title; a `Back` `Pressable` that exists only when the stack has more than one route |

## Syntax you need

```jsx
const [stack, setStack] = useState([{ name: initialRoute }]);
const current = stack[stack.length - 1];                       // the visible screen
const navigate = (name, params) => setStack((s) => [...s, { name, params }]);   // push
const goBack = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));      // pop, keep the root

const Screen = screens[current.name];                          // components are values, pick by name
<Screen navigation={{ navigate, goBack }} route={current} />   // inside a screen: route.params.id
```

React Native specifics: a phone shows ONE screen at a time with a back gesture or button, so navigation is a stack, not URLs and links. `Pressable` + `onPress` replace `<a href>` and `<button onClick>`. Real apps use `@react-navigation/native-stack` or Expo Router, which also animate, handle the Android hardware back button, keep screens mounted and support deep links. Here you build only the core idea.

## How it is checked

- the first screen is shown with no Back button
- pressing a product navigates to Detail and the params arrive (`route.params`)
- the header shows the current route name, and Back appears only after the first screen
- Back returns to the previous screen and keeps working through several levels
- `goBack()` on the first screen is a safe no-op
- a screen receives `navigation` and `route` props
