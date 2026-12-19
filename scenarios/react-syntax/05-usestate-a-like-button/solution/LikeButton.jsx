import { useState } from "react";

/**
 * WHAT:  A like button with a toggle and a count, built with useState.
 * WHY:   useState is the first hook everybody is asked about. The functional
 *        update form (n => n + 1) is the follow up that separates juniors from seniors.
 * HOW:
 *   1. Declare the state with useState (a number and a boolean).
 *   2. Toggle: flip the boolean and add or remove one like.
 *   3. Super like: call the setter three times with the functional form.
 *   4. Render the values and wire the handlers to onClick.
 * EDGE CASES: two instances on one page do not share state (state is per instance).
 */
export default function LikeButton() {
  // STEP 1: two pieces of state. Analogy: two whiteboards the component can read.
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  // STEP 2: toggle. Flip the boolean and move the count by one.
  function handleToggle() {
    setLiked((l) => !l);
    // INTERVIEW TIP: use the functional form when the next value depends on the old one.
    setLikes((n) => (liked ? n - 1 : n + 1));
  }

  // STEP 3: super like adds three. Each call gets the latest queued value.
  function handleSuperLike() {
    // COMMON MISTAKE: three times setLikes(likes + 1) adds only ONE.
    // `likes` is a snapshot of this render, so all three calls start from the same number.
    setLikes((n) => n + 1);
    setLikes((n) => n + 1);
    setLikes((n) => n + 1);
  }

  // STEP 4: render. The setter re-renders the component, so the text updates by itself.
  return (
    <div>
      <p>Likes: {likes}</p>
      <button onClick={handleToggle}>{liked ? "Unlike" : "Like"}</button>
      <button onClick={handleSuperLike}>Super like (+3)</button>
    </div>
  );
}
