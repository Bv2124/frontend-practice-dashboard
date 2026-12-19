# Merge vs rebase

**Both commands integrate changes from one branch into another, but merge preserves history and rebase rewrites it.** Merge adds a merge commit that ties two lines of work together. Rebase takes your commits, lifts them off, and replays them on top of the new base, so they get new hashes.

## Analogy
You and a colleague both edited a shared recipe. **Merge** is stapling the two edited copies together with a cover note saying "combined on Tuesday": everything is kept, the history is honest, but it gets cluttered. **Rebase** is picking up the latest version of the recipe and re-doing your edits on top of it, so it looks as if you started from the newest copy. The result is tidy, but the original sheets with your first attempt are gone.

## What each one does

```bash
# Merge: bring main into my branch
git switch feature/search
git merge main
```

```
          A---B---C-------M      feature/search   (M = merge commit, two parents)
         /               /
D---E---F---G---H---I---+        main
```

```bash
# Rebase: replay my commits on top of main
git switch feature/search
git rebase main
```

```
D---E---F---G---H---I                       main
                     \
                      A'--B'--C'            feature/search   (new hashes)
```

`A'`, `B'`, `C'` have the same changes as `A`, `B`, `C` but different parents, so they are different commits. The old `A`, `B`, `C` still exist for a while in the reflog.

```mermaid
flowchart LR
  subgraph Merge
    direction LR
    m1[F] --> m2[A] --> m3[B] --> m4[C] --> mm[M merge commit]
    m1 --> m5[G] --> m6[H] --> m7[I] --> mm
  end
  subgraph Rebase
    direction LR
    r1[F] --> r2[G] --> r3[H] --> r4[I] --> r5["A'"] --> r6["B'"] --> r7["C'"]
  end
```

## Key points
| | Merge | Rebase |
|---|---|---|
| History | Non linear, true to what happened | Linear, as if work was sequential |
| Commit hashes | Unchanged | Rewritten for every replayed commit |
| Extra commit | Yes, a merge commit | No |
| Conflicts | Resolved once, in the merge commit | May be resolved commit by commit |
| Safe on shared branches | Yes | No, it rewrites history |
| Undo | `git revert -m 1 <merge>` or reset | `git reflog` then `git reset --hard <old>` |
| `git bisect` and `git log` | Noisier | Cleaner and easier to read |

- **The golden rule:** never rebase commits that exist on a remote branch others use (`main`, `develop`, a shared feature branch). Their copies still point to the old hashes and you create duplicate, diverged history.
- Rebasing your own local or personal pushed branch is fine and common.
- `git pull` is `fetch` plus `merge` by default. `git pull --rebase` is `fetch` plus `rebase`, which avoids pointless "Merge branch main into main" commits. Set it once with `git config --global pull.rebase true`.
- After rebasing a branch that was already pushed, the remote has the old hashes, so a normal push is rejected. Use `git push --force-with-lease`. It refuses to overwrite if someone else pushed in the meantime, unlike plain `--force`.
- Interactive rebase (`git rebase -i HEAD~4`) lets you squash, reorder, edit and drop your own commits to tidy a branch before review.
- A **squash merge** on the pull request collapses the whole branch into one commit on `main`. It gives a linear `main` without anyone having to rebase.

## Typical team workflow

```bash
git switch main && git pull
git switch -c feature/search

# ...commit work...

git fetch origin
git rebase origin/main              # keep my branch current, resolve conflicts here
git push --force-with-lease         # only needed if the branch was already pushed

# open PR, then merge it into main with "squash" or a normal merge commit
```

If the rebase goes wrong:

```bash
git rebase --abort                  # while it is still in progress
git reflog                          # find the commit before the rebase
git reset --hard HEAD@{5}           # go back (example index)
```

## What to say in the interview
"Merge preserves the true history and adds a merge commit; rebase rewrites my commits on top of the latest base, giving a clean linear history but new hashes. My rule is: rebase my own unshared work to stay current and tidy it with an interactive rebase, and merge, or squash merge, when integrating into a shared branch. I never rebase commits others have based work on, and when I have to push a rebased branch I use `--force-with-lease`, not `--force`."

## Common mistakes
- Rebasing `main` or any branch teammates have pulled, then force pushing over their work.
- Using `git push --force` instead of `--force-with-lease`.
- Panicking in the middle of a rebase conflict instead of `git rebase --abort` or `--continue`.
- Thinking rebase "loses" commits. The old ones stay in the reflog for weeks.
- Merging `main` into a feature branch repeatedly, which fills history with merge noise. Rebase or squash instead.
- Resolving the same conflict again and again across a long rebase. Rebase more often, or squash first.

## Common follow-up questions
- What does `git pull --rebase` do and why would a team set it as the default?
- You rebased a pushed branch. How do you push it safely?
- Squash merge versus rebase then merge: what are the trade-offs?
- How do you recover a branch after a bad rebase? (`git reflog`)
- What is the difference between `git merge --no-ff` and a fast forward merge?
