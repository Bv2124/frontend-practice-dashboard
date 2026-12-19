import { useEffect, useState } from "react";

// TODO 1: add the return type [boolean, () => void]. Without it TypeScript infers an array
// of (boolean | function), which breaks destructuring.
export function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn((v) => !v);
  return [on, toggle];
}

// TODO 2: make it generic: useLocalStorage<T>(key: string, initial: T)
// and return [T, Dispatch<SetStateAction<T>>] (import both types from "react").
export function useLocalStorage(key: string, initial: any): any {
  const [value, setValue] = useState<any>(() => {
    // TODO 3: read the saved JSON from localStorage. If nothing is stored or the JSON is
    // invalid, return `initial` (use try / catch).
    return initial;
  });

  useEffect(() => {
    // TODO 4: save the value as JSON (inside try / catch, storage can be full or blocked).
  }, [key, value]);

  return [value, setValue];
}

// TODO 5: make it generic: useDebounce<T>(value: T, delay: number): T
export function useDebounce(value: any, delay: number): any {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // TODO 6: wait `delay` ms before copying value into debounced, and clear the timer in cleanup.
    setDebounced(value);
  }, [value, delay]);

  return debounced;
}
