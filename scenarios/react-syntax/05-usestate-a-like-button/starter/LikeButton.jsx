import { useState } from "react";

export default function LikeButton() {
  // TODO 1: declare two pieces of state with useState:
  //         const [likes, setLikes] = useState(0);
  //         const [liked, setLiked] = useState(false);
  const likes = 0;
  const liked = false;

  function handleToggle() {
    // TODO 2: flip `liked` and move `likes` by one (add one if it was not liked, otherwise subtract one).
    //         Use the functional form: setLiked((l) => !l); setLikes((n) => (liked ? n - 1 : n + 1));
  }

  function handleSuperLike() {
    // TODO 3: add 3 likes in ONE click. Call the setter three times: setLikes((n) => n + 1);
    //         Hint: setLikes(likes + 1) three times would only add ONE. Why? The functional form fixes it.
  }

  return (
    <div>
      <p>Likes: {likes}</p>
      {/* TODO 4: wire the buttons with onClick={handleToggle} and onClick={handleSuperLike}. */}
      <button>{liked ? "Unlike" : "Like"}</button>
      <button>Super like (+3)</button>
    </div>
  );
}
