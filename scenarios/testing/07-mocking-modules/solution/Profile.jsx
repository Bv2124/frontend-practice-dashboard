import { useEffect, useState } from "react";
import { EVENTS, track } from "./analytics";
import { fetchUser } from "./userService";

// Shows a user's name and role. After the user loads it records an analytics event.
export default function Profile({ userId }) {
  const [state, setState] = useState({ status: "loading", user: null });

  useEffect(() => {
    let ignore = false;
    setState({ status: "loading", user: null });

    fetchUser(userId)
      .then((user) => {
        if (ignore) return;
        setState({ status: "success", user });
        track(EVENTS.PROFILE_VIEWED, { userId });
      })
      .catch(() => {
        if (!ignore) setState({ status: "error", user: null });
      });

    return () => {
      ignore = true;
    };
  }, [userId]);

  if (state.status === "loading") return <p>Loading profile...</p>;
  if (state.status === "error") return <p role="alert">Could not load profile</p>;

  return (
    <article aria-label="Profile">
      <h2>{state.user.name}</h2>
      <p>Role: {state.user.role}</p>
    </article>
  );
}
