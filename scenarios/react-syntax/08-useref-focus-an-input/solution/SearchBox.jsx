import { useEffect, useRef, useState } from "react";

/**
 * WHAT:  A search input that is focused on mount, plus a button that focuses it again.
 *        It also keeps a click counter in a ref to show that refs do not re-render.
 * WHY:   useRef has two jobs (DOM access and a mutable value). Interviewers ask
 *        "ref vs state?" constantly.
 * HOW:
 *   1. Create a DOM ref and attach it to the input with ref={...}.
 *   2. Focus the input on mount inside useEffect.
 *   3. In a click handler call inputRef.current.focus() and bump a second ref.
 *   4. A state value copies the ref counter only when "Show count" is clicked.
 * EDGE CASES: .current is null before mount, so touch it only in effects and handlers.
 */
export default function SearchBox() {
  // STEP 1: a ref for the DOM node. It starts as null and React fills it after mount.
  const inputRef = useRef(null);
  // A ref for a plain number. Analogy: a sticky note in your pocket, nobody else sees it change.
  const clicks = useRef(0);
  // This state is only here so "Show count" has something to display.
  const [shown, setShown] = useState(0);

  // STEP 2: focus on mount. Effects run after the DOM exists, so .current is set.
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // STEP 3: the handler uses both refs. Neither one causes a re-render.
  function handleFocusClick() {
    // INTERVIEW TIP: changing .current is invisible to React. That is the whole point of a ref.
    clicks.current += 1;
    inputRef.current.focus();
  }

  // STEP 4: copy the ref into state when we WANT the screen to update.
  // COMMON MISTAKE: expecting the text to change as soon as clicks.current changes.
  function handleShowCount() {
    setShown(clicks.current);
  }

  return (
    <div>
      <input ref={inputRef} aria-label="Search" />
      <button onClick={handleFocusClick}>Focus search</button>
      <button onClick={handleShowCount}>Show count</button>
      <p>Focus clicks: {shown}</p>
    </div>
  );
}
