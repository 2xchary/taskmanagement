# Branch history

Every update to LOCK IN lives on its own branch and gets its own history file here, so any chat (or person) can read what was done and why. Nothing goes to `main` until Zach says everything is ready.

## How to read the history
- All branches: `git branch -a`
- What one branch changed: `git log main..<branch> --oneline`
- Its history note: `git show <branch>:docs/branches/<branch-with-dashes>.md`
- Every note at once: `git log --all --name-only --format= -- docs/branches | sort -u`

## Rules for each new update
1. Start from the latest `main`: `git switch main` then `git switch -c <type>/<short-name>`.
   Types: `feature/`, `fix/`, `chore/`. Example: `feature/shop-themes`.
2. Create `docs/branches/<type>-<short-name>.md` (slash becomes a dash) from the template below and keep it current while you work. Update it in the same commits as the code.
3. Commit small and often on the branch, with plain messages.
4. Do not merge to `main`, and do not push, until Zach says so. If a branch depends on another unmerged branch, say so under "Depends on".
5. When Zach says merge, set the Status to `merged`, then merge into `main`. Skills such as `/createcode` and `/lockin-announcement` live in `~/.claude/skills`, not in this repo, so they are never part of a branch.

## Template
```markdown
# <branch name>

- Status: in progress | ready for review | merged | abandoned
- Started: YYYY-MM-DD
- Depends on: none (or another branch)
- Database: none (or the numbered SQL file Zach must run, e.g. supabase/056_x.sql)

## Goal
One or two sentences: what this change is for.

## What changed
- Files and behaviour, in plain words.

## Decisions and why
- Anything a later chat would otherwise have to guess.

## Tested
- How it was checked (build, `npm run dev:phone` preview, etc.) and what is not yet checked.

## Left to do
- Open items, or "nothing".
```
