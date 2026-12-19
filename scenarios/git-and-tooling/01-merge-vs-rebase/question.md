# Merge vs rebase

You are on a feature branch called `feature/search`. While you were working, three new commits landed on `main`. You need to bring those commits into your branch before opening a pull request.

## Task
Explain, as you would to a teammate or an interviewer:

1. What `git merge main` does to the history, and what `git rebase main` does.
2. How the commit graph looks after each one (draw it).
3. When you would pick each, and the one rule you must never break with rebase.
4. The exact commands you would type, including how to push afterwards.

## Starting point

```
          A---B---C        feature/search
         /
D---E---F---G---H---I      main
```

`F` is the common ancestor. `G`, `H`, `I` are the new commits on `main`.

## What a good answer covers
- Merge keeps history as it happened and adds a merge commit. Rebase replays your commits on top of the new base and gives them new hashes.
- The "golden rule": do not rebase commits that other people already have.
- Practical team workflows (rebase locally, merge to main, `--force-with-lease`).
