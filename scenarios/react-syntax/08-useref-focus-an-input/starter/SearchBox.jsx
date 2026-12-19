import { useEffect, useRef, useState } from "react";

export default function SearchBox() {
  // TODO 1: create the refs.
  //         const inputRef = useRef(null);   // will hold the DOM node
  //         const clicks = useRef(0);        // a number that survives renders, without re-rendering
  const [shown, setShown] = useState(0);

  // TODO 2: focus the input on mount. Effects run after the DOM exists:
  //         useEffect(() => { inputRef.current.focus(); }, []);
  void useEffect; // remove this line once you use useEffect

  function handleFocusClick() {
    // TODO 4: add one to the counter and focus the input:
    //         clicks.current += 1;   inputRef.current.focus();
  }

  function handleShowCount() {
    // TODO 5: copy the ref into state so the screen updates: setShown(clicks.current);
    void setShown; // remove this line once you use setShown
  }

  return (
    <div>
      {/* TODO 3: attach the ref to the input with ref={inputRef}. */}
      <input aria-label="Search" />
      <button onClick={handleFocusClick}>Focus search</button>
      <button onClick={handleShowCount}>Show count</button>
      <p>Focus clicks: {shown}</p>
    </div>
  );
}
