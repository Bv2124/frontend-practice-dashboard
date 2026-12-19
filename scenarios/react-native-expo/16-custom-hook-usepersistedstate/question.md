# Custom hook: usePersistedState

Write the hook in `usePersistedState.js`: it is `useState` whose value **survives app restarts** because it is saved in AsyncStorage. A small demo component (`Counter.jsx`, given, do not edit) uses it. The tests in `usePersistedState.test.jsx` check it through the component **and** directly with `renderHook`.

```jsx
const [count, setCount, ready] = usePersistedState("count", 0);
```

| Piece | Requirement |
|---|---|
| signature | `usePersistedState(key, initialValue)` returns `[value, setValue, ready]` |
| before the read | `value` is `initialValue` and `ready` is `false` |
| load | on mount (and when `key` changes) read `key` from AsyncStorage; if present `JSON.parse` it, then `ready` becomes `true` |
| nothing stored | the value stays `initialValue` |
| save | every time `value` changes (after `ready`) write `JSON.stringify(value)` to AsyncStorage |
| `setValue` | works like `useState`'s setter, including `setValue(v => v + 1)` |
| safety | the initial value must NOT overwrite a stored value before it was read; ignore a late read after unmount |

## Syntax you need

```jsx
import AsyncStorage from "@react-native-async-storage/async-storage";

useEffect(() => {
  let cancelled = false;
  AsyncStorage.getItem(key).then((raw) => { /* raw is a string or null */ });
  return () => { cancelled = true; };
}, [key]);

AsyncStorage.setItem(key, JSON.stringify(value));   // objects must be strings
```

Testing a hook alone: `const { result } = renderHook(() => usePersistedState("k", 0));` and `result.current` is the returned array. Wrap calls that change state in `act(() => ...)`, wait for async work with `waitFor`.

This is a React Native specific variant of a hook you may know from the web (`useLocalStorage`): the difference is that the storage is **async**, so the hook needs the third value `ready`.

## How it is checked

- `ready` is false first, then true; the initial value is used until then
- a stored value is loaded (numbers and objects through JSON)
- changing the value writes it to AsyncStorage
- functional updates work
- a stored value is never overwritten by the initial value
- the demo `Counter` restores its count after a remount
