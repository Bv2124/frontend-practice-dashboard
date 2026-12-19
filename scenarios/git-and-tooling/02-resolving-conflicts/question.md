# Resolving conflicts

You run `git merge main` on your feature branch and Git prints:

```
Auto-merging src/components/Header.jsx
CONFLICT (content): Merge conflict in src/components/Header.jsx
CONFLICT (modify/delete): src/utils/format.js deleted in main and modified in HEAD.
Automatic merge failed; fix conflicts and then commit the result.
```

## Task
Walk through how you would resolve this safely:

1. How do you see which files are conflicted?
2. What do the conflict markers in `Header.jsx` mean? Given the snippet below, what should the final file look like?
3. What do you do for the modify/delete conflict?
4. What commands finish the merge, and how do you bail out if you get lost?
5. How do you make sure the resolution is actually correct?

```jsx
function Header({ user }) {
<<<<<<< HEAD
  return <h1 className="title">Hello, {user.name}!</h1>;
=======
  return <h1 className="title-lg">Welcome, {user.firstName}</h1>;
>>>>>>> main
}
```

Context: on your branch you added the exclamation mark and kept `user.name`. On `main`, a teammate renamed the class to `title-lg`, changed the greeting to "Welcome" and moved the user model from `name` to `firstName`.

## What a good answer covers
- Reading the markers and combining intent, not just picking a side.
- `git status`, `git add`, `git merge --continue`, `git merge --abort`.
- Tests and a final diff review after resolving.
- A mention of tools and of how to prevent conflicts.
