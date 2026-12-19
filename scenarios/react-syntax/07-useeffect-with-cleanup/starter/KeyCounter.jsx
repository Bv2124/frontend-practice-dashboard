import { useEffect, useState } from "react";

export default function KeyCounter() {
  const [count, setCount] = useState(0);

  // TODO 1: an effect that keeps the tab title in sync:
  //         useEffect(() => { document.title = `Keys: ${count}`; }, [count]);
  //         The array at the end is the dependency array: the effect re-runs when `count` changes.

  // TODO 2: a SECOND effect that subscribes once, with an empty array [].
  //         Inside it: const onKeyDown = () => setCount((c) => c + 1);
  //                    window.addEventListener("keydown", onKeyDown);
  // TODO 3: return a cleanup function from that effect that removes the SAME handler:
  //         return () => window.removeEventListener("keydown", onKeyDown);
  void setCount; // remove this line once you use setCount

  return <p>Keys pressed: {count}</p>;
}
