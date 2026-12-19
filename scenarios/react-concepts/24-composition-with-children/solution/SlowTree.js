import { useRef } from "react";

// Pretend this is an expensive subtree. The counter shows how often it renders.
export default function SlowTree() {
  const renders = useRef(0);
  renders.current += 1;
  console.log("1. SlowTree rendered", renders.current);
  return <p className="badge">SlowTree renders: {renders.current}</p>;
}
