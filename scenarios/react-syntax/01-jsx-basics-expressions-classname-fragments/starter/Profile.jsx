export default function Profile() {
  const user = {
    name: "Ada Lovelace",
    avatar: "/ada.png",
    skills: ["Maths", "Code", "Poetry"],
  };

  // TODO: replace `null` with JSX. Build it in these steps.
  // TODO 1: return a fragment `<> ... </>` (one return, two siblings: a header and a paragraph).
  // TODO 2: <header className="profile-card"> (className, NOT class) containing:
  //           - a self closing <img /> with src={user.avatar} and alt={user.name}
  //           - an <h2> that shows {user.name}
  // TODO 3: <p className="skills"> that reads "Skills: 3". Use {user.skills.length} for the number.
  // Hint: { } runs JavaScript inside JSX.
  return null;
}
