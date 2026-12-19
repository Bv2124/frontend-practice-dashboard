import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Fill in the TODOs. The tests in usePersistedState.test.jsx are the spec.
export function usePersistedState(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  // TODO 1: nothing has been read yet, so `ready` must start as false: useState(false).
  const [ready, setReady] = useState(true);

  // TODO 2: LOAD effect, useEffect(() => {...}, [key]):
  //   let cancelled = false;
  //   AsyncStorage.getItem(key).then((raw) => {
  //     if (cancelled) return;
  //     if (raw !== null) setValue(JSON.parse(raw));   // the stored value is a JSON string, or null
  //     setReady(true);
  //   });
  //   return () => { cancelled = true; };
  void setReady;

  // TODO 3: SAVE effect, useEffect(() => {...}, [key, value, ready]):
  //   if (!ready) return;   // do not overwrite stored data with the initial value
  //   AsyncStorage.setItem(key, JSON.stringify(value));
  void AsyncStorage;

  return [value, setValue, ready];
}
