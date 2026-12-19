# Resolving conflicts

**A conflict is Git saying "two changes touched the same place and I cannot decide which one wins."** It is not an error: you choose the final content, stage it, and continue.

## Analogy
Two editors correct the same sentence in a shared document at the same time. The system cannot know which edit is right, so it highlights both versions and asks a human. The right fix is often a *combination* of both edits, not just picking one.

## The workflow

```bash
git merge main
# CONFLICT ... Automatic merge failed

git status                      # "Unmerged paths" lists the conflicted files
git diff                        # shows only the conflicted hunks (combined diff)
```

```
<<<<<<< HEAD                 <- your side (the branch you are on)
  my version
=======                      <- separator
  their version
>>>>>>> main                 <- the incoming side (the branch being merged)
```

1. Open each conflicted file.
2. Decide the final code. Keep mine, keep theirs, or (most often) merge the intent of both.
3. Delete all three marker lines. A leftover `<<<<<<<` will break the build.
4. `git add <file>` to mark it resolved.
5. Run the app, linter and tests.
6. `git merge --continue` (or `git commit`).

For the snippet in the question, the intent is: new class, new greeting, new field, and my exclamation mark:

```jsx
function Header({ user }) {
  return <h1 className="title-lg">Welcome, {user.firstName}!</h1>;
}
```

Picking "mine" would crash because `user.name` no longer exists. Picking "theirs" would silently drop my change. Reading both sides and the commits that caused them is the job.

## Other conflict types
| Conflict | Meaning | How to resolve |
|---|---|---|
| content | same lines edited on both sides | edit the file, remove markers, `git add` |
| modify/delete | one side edited a file the other deleted | decide: `git add src/utils/format.js` to keep it, or `git rm src/utils/format.js` to accept the deletion (and move my edits elsewhere if needed) |
| rename/rename, add/add | both sides created or renamed to the same path | pick a name, merge contents manually |
| lock files (`package-lock.json`) | generated, unreadable to merge by hand | take one side, then regenerate: `npm install` |

Shortcuts when you really want a whole side:

```bash
git checkout --ours   path/to/file     # my side (HEAD)
git checkout --theirs path/to/file     # incoming side
```

## Ours vs theirs flips in a rebase
During `git merge main`, "ours" is your branch and "theirs" is `main`. During `git rebase main`, Git replays your commits onto `main`, so "ours" is `main` (the branch being built) and "theirs" is your commit being replayed. This is a classic source of mistakes.

```bash
git rebase main
# conflict in a commit
# fix files, then:
git add src/components/Header.jsx
git rebase --continue
# or: git rebase --skip   (drop this commit)   /   git rebase --abort
```

## Bailing out and recovering

```bash
git merge --abort               # back to the state before the merge
git rebase --abort              # same for a rebase
git checkout -m path/to/file    # recreate the conflict markers for one file
git restore --merge path/to/file
```

## Verify the result
- `git diff --check` finds leftover conflict markers and whitespace errors.
- Search the project for `<<<<<<<`.
- Run tests, lint and a build. A conflict-free merge can still be semantically broken (for example `main` renamed a function that your new code calls).
- `git diff main...HEAD` (or look at the PR diff) to review what you are really shipping.

## Tools
- VS Code merge editor: "Accept Current / Incoming / Both" and a three-way view.
- `git mergetool` launches the configured tool; `git config merge.conflictstyle zdiff3` also shows the common ancestor in the markers, which makes intent much clearer.
- `git config rerere.enabled true` records how you resolved a conflict and reapplies it automatically if the same one comes back (handy during repeated rebases).

## Preventing conflicts
- Short lived branches and small pull requests.
- Merge or rebase from `main` often so you resolve small conflicts early.
- Avoid mass reformatting in feature PRs; run Prettier in its own commit (see the ESLint and Prettier scenario).
- Talk to the person editing the same file. Split big files into smaller modules.
- Keep generated files out of source control or regenerate them.

## What to say in the interview
"I read the conflict as two intentions, not two blobs of text. I check `git status`, open the file, look at both sides and the commits behind them, write the correct final code, remove the markers, `git add`, and run the tests before `git merge --continue`. If I get lost I `--abort` and start again. For lock files I regenerate rather than hand-edit. To reduce conflicts I keep branches small, sync with `main` often and keep formatting changes separate."

## Common mistakes
- Blindly taking "ours" or "theirs" for the whole file with `-X ours`.
- Leaving conflict markers in the code and committing them.
- Not running the tests after resolving.
- Hand editing `package-lock.json` instead of regenerating.
- Confusing ours and theirs during a rebase.
- Resolving a conflict without understanding the other person's change. Ask them.

## Common follow-up questions
- What is the difference between ours and theirs in a merge versus a rebase?
- How do you abort a merge or rebase halfway?
- How do you reduce conflicts in a team?
- What does `git rerere` do?
- What is a three-way merge and why does Git need a common ancestor?
