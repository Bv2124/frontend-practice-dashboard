/**
 * WHAT:  Three custom hooks with precise types: useToggle, useLocalStorage<T>, useDebounce<T>.
 * WHY:   Interviewers ask how to type hooks to see if you know tuples, generics and how to
 *        reuse React's own types (Dispatch, SetStateAction).
 * HOW:
 *   1. Annotate the return type, especially tuples.
 *   2. Add a generic T when the output type follows the input type.
 *   3. Read storage lazily, write it in an effect, clean timers up.
 * EDGE CASES: invalid JSON in storage, blocked storage, fast changes while debouncing.
 */
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

// STEP 1: an explicit tuple return type.
// COMMON MISTAKE: without it, `return [on, toggle]` is inferred as (boolean | (() => void))[]
// and `const [open, toggle] = useToggle()` gives both a union type.
export function useToggle(initial = false): [boolean, () => void] {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn((v) => !v);
  return [on, toggle];
}

// STEP 2: a generic hook that mirrors useState's own signature.
// Analogy: a vending machine labelled "snack of type T".
export function useLocalStorage<T>(key: string, initial: T): [T, Dispatch<SetStateAction<T>>] {
  // STEP 3: a lazy initialiser reads storage ONCE, not on every render.
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return initial;
      }
      // INTERVIEW TIP: `as T` is an assertion, not a check. For untrusted data validate it
      // with a type guard or zod before trusting it.
      return JSON.parse(raw) as T;
    } catch {
      // Invalid JSON or blocked storage: fall back to the initial value.
      return initial;
    }
  });

  // STEP 4: writing to storage is a side effect, so it belongs in an effect (not in render).
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage may be full or disabled. The app should still work, so ignore the error.
    }
  }, [key, value]);

  return [value, setValue];
}

// STEP 5: T flows through: a string in gives a string out.
export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    // STEP 6: restart the timer whenever value changes; the cleanup cancels the old one.
    // COMMON MISTAKE: forgetting the cleanup leaves one timer per keystroke running.
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
