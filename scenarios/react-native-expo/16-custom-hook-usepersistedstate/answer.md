# Custom hook: usePersistedState

**A custom hook is a function that calls other hooks to package reusable stateful logic; `usePersistedState` is `useState` plus loading and saving to AsyncStorage.** Because AsyncStorage is async the hook also exposes a `ready` flag, so screens can wait for the stored value.

## Analogy
A **notebook that copies itself**. You write on the page (state) as usual, and a clerk (the save effect) photocopies every change into the archive (AsyncStorage). When you open the notebook the next day the clerk first fetches the archived copy (load effect), and until it arrives you see a "fetching" sticker (`ready: false`).

## Key points
- Custom hooks start with `use` and may call other hooks. They share **logic**, not state: each call has its own state.
- Two effects with one job each: LOAD (on mount / key change) and SAVE (when `value` changes).
- Guard the save with `ready`. Otherwise the first render writes `initialValue` over the stored data before it was ever read (a classic data loss bug).
- Serialise with JSON: objects, arrays, numbers and booleans round trip. `undefined`, `Date` and functions do not.
- Return a tuple `[value, setValue, ready]` like `useState`, so usage feels familiar. The plain `useState` setter already supports functional updates.
- Cancel flag in the load effect: ignore a late answer after unmount or after `key` changed.
- Test a hook with `renderHook` (and `act`, `waitFor`) and once through a real component.
- In the real world: **zustand `persist` middleware** with an AsyncStorage `storage`, **react-native-mmkv** (synchronous, so no `ready`), or TanStack Query's persister. Keep secrets in `expo-secure-store`, never in this hook.

## What to say in the interview
"It is useState plus persistence. One effect loads the key from AsyncStorage and flips `ready`, another saves `JSON.stringify(value)` whenever it changes, but only after `ready`, so the initial value can't overwrite stored data. It returns `[value, setValue, ready]`. I cancel the load on unmount, and I test it with `renderHook` plus a small demo component. For production I would consider zustand's persist middleware or MMKV, which is synchronous."

## Common mistakes
- Saving before `ready` (the initial value overwrites the stored one).
- Forgetting `JSON.stringify` / `JSON.parse` (`"[object Object]"`).
- Treating `null` (missing key) as a stored value.
- No cancel flag, so a late read sets state on an unmounted component or for the wrong key.
- Missing deps (`[key, value, ready]`), or putting the whole hook logic in one effect that re-reads on every change.
- Returning an object when callers expect a `useState`-like tuple.

## Syntax cheat sheet
```jsx
export function usePersistedState(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [ready, setReady] = useState(false);

  useEffect(() => {                         // LOAD
    let cancelled = false;
    AsyncStorage.getItem(key).then((raw) => {
      if (cancelled) return;
      if (raw !== null) setValue(JSON.parse(raw));
      setReady(true);
    });
    return () => { cancelled = true; };
  }, [key]);

  useEffect(() => {                         // SAVE
    if (!ready) return;
    AsyncStorage.setItem(key, JSON.stringify(value));
  }, [key, value, ready]);

  return [value, setValue, ready];
}
```
Why: two small effects, each with one reason to run.

## Common follow-up questions
- How do you type it? (`usePersistedState<T>(key: string, initial: T): [T, Dispatch<SetStateAction<T>>, boolean]`)
- How do you hide the loading flash? (`expo-splash-screen` `preventAutoHideAsync` until ready)
- Why does MMKV not need `ready`? (synchronous reads)
- How do you test it? (`renderHook`, `act`, `waitFor`, clear the store in `beforeEach`)
