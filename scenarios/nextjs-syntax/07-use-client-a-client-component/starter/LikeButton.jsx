// Real Next.js file: app/like-button.tsx
// TODO 1: the line "use client"; must be the FIRST statement of this file (comments may come before it).
import { useState } from "react";

export default function LikeButton() {
  // TODO 2: replace this constant with state:  const [likes, setLikes] = useState(0);
  const likes = 0;

  return (
    <div>
      <p>Likes: {likes}</p>
      {/* TODO 3: add onClick={() => setLikes((n) => n + 1)} to the button */}
      <button>Like</button>
    </div>
  );
}

void useState;
