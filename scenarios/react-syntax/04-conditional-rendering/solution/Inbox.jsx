/**
 * WHAT:  A small inbox header that changes with the user and the unread count.
 * WHY:   Conditional rendering is everywhere in real UIs. Interviewers love the
 *        "0 &&" trap because it shows whether you know how React prints values.
 * HOW:
 *   1. Early return when nobody is signed in.
 *   2. Greet the user.
 *   3. Use a ternary for the either/or unread message.
 *   4. Use && for the optional badge and the admin link.
 * EDGE CASES: unread = 0 must not print a stray 0; a missing isAdmin means "not admin".
 */
export default function Inbox({ user, unread }) {
  // STEP 1: early return. Everything below can safely assume `user` exists.
  // INTERVIEW TIP: guard cases first keeps the main JSX flat and readable.
  if (!user) {
    return <p>Please sign in</p>;
  }

  return (
    <div>
      <h2>Welcome, {user.name}</h2>

      {/* STEP 2: && shows the badge only when there is something to count. */}
      {/* COMMON MISTAKE: writing the number alone on the left of && prints a 0 for zero. */}
      {/* Comparing with > 0 makes the left side a real boolean. */}
      {unread > 0 && <span className="badge">{unread}</span>}

      {/* STEP 3: a ternary, because there are two branches (either/or). */}
      {unread > 0 ? <p>You have {unread} unread messages</p> : <p>No new messages</p>}

      {/* STEP 4: show-or-nothing. isAdmin is a boolean, so && is safe here. */}
      {user.isAdmin && <a href="/admin">Admin panel</a>}
    </div>
  );
}
