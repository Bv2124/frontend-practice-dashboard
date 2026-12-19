/**
 * WHAT:  A profile component that shows a name, an avatar and a skills count.
 * WHY:   JSX is the first thing every React interview checks: braces, className,
 *        self closing tags and fragments.
 * HOW:
 *   1. Keep the data in a plain JavaScript object.
 *   2. Write markup in JSX and use { } to print values.
 *   3. Use className (not class) and close every tag.
 *   4. Return a fragment so there is no extra wrapper div.
 * EDGE CASES: an empty skills array prints "Skills: 0", it does not break.
 */
export default function Profile() {
  const user = {
    name: "Ada Lovelace",
    avatar: "/ada.png",
    skills: ["Maths", "Code", "Poetry"],
  };

  // STEP 1: return a fragment <> ... </> because we return two siblings.
  // INTERVIEW TIP: a fragment adds nothing to the DOM, so flex and grid parents stay happy.
  return (
    <>
      {/* STEP 2: className, not class. */}
      {/* COMMON MISTAKE: class="profile-card" is HTML, not JSX (older React versions log a warning). */}
      <header className="profile-card">
        {/* STEP 3: <img /> has no children, so it closes itself. src and alt take expressions. */}
        <img src={user.avatar} alt={user.name} />
        {/* STEP 4: curly braces run JavaScript. */}
        <h2>{user.name}</h2>
      </header>
      {/* Any expression works in braces, even a calculation. */}
      <p className="skills">Skills: {user.skills.length}</p>
    </>
  );
}
