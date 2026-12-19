export default function Inbox({ user, unread }) {
  // TODO 1: early return. If there is no user, return <p>Please sign in</p> right here.
  //         Syntax: if (!user) { return <p>...</p>; }

  return (
    <div>
      <h2>Welcome, {user?.name}</h2>

      {/* TODO 2: show <span className="badge">{unread}</span> ONLY when unread is above zero.
                  Use && with a comparison (unread > 0 && ...). Careful: `unread && ...` prints a 0! */}

      {/* TODO 3: a ternary (condition ? A : B).
                  unread above zero -> <p>You have {unread} unread messages</p>
                  otherwise         -> <p>No new messages</p> */}

      {/* TODO 4: show <a href="/admin">Admin panel</a> only when user.isAdmin is true (use &&). */}
    </div>
  );
}
