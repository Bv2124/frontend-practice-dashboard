import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * WHAT:  usePersistedState(key, initialValue): useState whose value is saved in AsyncStorage
 *        and restored on the next launch. Returns [value, setValue, ready].
 * WHY:   Extracting reusable stateful logic into a custom hook is a core interview skill,
 *        and persistence with an ASYNC store is the interesting twist on useLocalStorage.
 * HOW:
 *   1. `value` is plain useState, `ready` says "the stored value has been read".
 *   2. LOAD effect: read the key, JSON.parse it when present, then set ready.
 *   3. SAVE effect: after ready, JSON.stringify the value into AsyncStorage.
 *   4. Return a useState-like tuple plus ready.
 * EDGE CASES: missing key (null), the initial value must not overwrite stored data,
 *             unmount or key change during the read, objects via JSON.
 */
export function usePersistedState(key, initialValue) {
  // STEP 1: state. `ready` starts false because the async read has not finished yet.
  const [value, setValue] = useState(initialValue);
  const [ready, setReady] = useState(false);

  // STEP 2: LOAD. Runs on mount and whenever the key changes.
  useEffect(() => {
    let cancelled = false; // ignore a late answer (unmounted, or key already changed)
    AsyncStorage.getItem(key).then((raw) => {
      if (cancelled) return;
      // INTERVIEW TIP: AsyncStorage returns a string or null. null means "never saved".
      if (raw !== null) setValue(JSON.parse(raw));
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [key]);

  // STEP 3: SAVE. Analogy: a clerk who photocopies every change into the archive.
  // COMMON MISTAKE: saving before `ready`. The initial value would overwrite the stored one.
  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(key, JSON.stringify(value));
  }, [key, value, ready]);

  // STEP 4: a tuple like useState, so the hook feels familiar. setValue from useState
  // already supports functional updates: setValue((v) => v + 1).
  // COMMON MISTAKE: returning an object, then callers cannot rename the values freely.
  return [value, setValue, ready];
}
