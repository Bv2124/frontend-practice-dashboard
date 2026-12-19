# AsyncStorage: persist a note

**`AsyncStorage` is React Native's simple, asynchronous, unencrypted key-value store: strings in, strings out, every call returns a Promise.** Because reading takes time you need a "not ready yet" state so the UI does not flash empty or overwrite saved data.

## Analogy
It is a **locker room**. You hand a ticket (key) to the attendant and wait; they come back later with your bag (Promise). Until they return you do not know whether the locker is full or empty, so you show a "please wait" sign (loading state) instead of an empty bag.

## Key points
- Package: `@react-native-async-storage/async-storage` (`npx expo install @react-native-async-storage/async-storage`). Works in Expo Go and dev builds.
- API: `getItem`, `setItem`, `removeItem`, `clear`, `getAllKeys`, `multiGet`, `multiSet`. All async.
- Values are **strings**. Objects need `JSON.stringify` on write and `JSON.parse` on read. A missing key returns `null`.
- Load in `useEffect(..., [])` and track `ready`. Never render the editable value before the read finished, or a fast save could overwrite the stored data with `""`.
- Add a cancel flag so you do not set state after unmount.
- It is **not encrypted**. Secrets (tokens, passwords) go in `expo-secure-store` (Keychain / Keystore).
- Bigger or faster needs: `react-native-mmkv`, `expo-sqlite`, or `expo-file-system`.

## What to say in the interview
"AsyncStorage is the RN equivalent of localStorage but async and unencrypted. I read it in an effect on mount and keep a `ready` flag, so I show a spinner until the value arrives and never render or save before that. I write with `await AsyncStorage.setItem` from the Save handler, and I stringify objects. For tokens I would use `expo-secure-store` instead, and for lots of data SQLite or MMKV."

## Common mistakes
- Treating it as synchronous (`const v = AsyncStorage.getItem(k)` gives a Promise, not a string).
- Storing an object without `JSON.stringify` (it becomes `"[object Object]"`).
- No loading state: the input flashes empty, then jumps to the saved text.
- Forgetting `null` handling (`saved ?? ""`).
- Putting secrets in AsyncStorage.
- Awaiting inside `useEffect` directly (`useEffect(async () => ...)` is wrong, call an inner async function or use `.then`).

## Syntax cheat sheet
```jsx
useEffect(() => {
  let cancelled = false;
  AsyncStorage.getItem(NOTE_KEY).then((saved) => {
    if (cancelled) return;
    setText(saved ?? "");
    setReady(true);
  });
  return () => { cancelled = true; };
}, []);

const save = async () => {
  await AsyncStorage.setItem(NOTE_KEY, text);
  setStatus("Saved");
};
```
Why: the read is a Promise, so the component has two phases, "reading" and "ready".

## Common follow-up questions
- How do you store an object or an array? (JSON.stringify / JSON.parse, a versioned key)
- How would you auto-save while typing? (debounce, or save on blur)
- Where do tokens go? (`expo-secure-store`)
- How do you test it? (use the mock / stand-in, `await AsyncStorage.clear()` in `beforeEach`, `findBy*` queries)
