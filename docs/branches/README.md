# Branch history

LOCK IN is worked on one branch per week, with a history file here, so any chat (or person) can read what was done and why. The week goes to `main` at its end, when Zach says so.

## How to read the history
- All branches: `git branch -a`
- What one branch changed: `git log main..<branch> --oneline`
- Its history note: `git show <branch>:docs/branches/<branch-with-dashes>.md`
- Every note at once: `git log --all --name-only --format= -- docs/branches | sort -u`

## Rules
1. Use this week's branch `week/YYYY-MM-DD` (the Monday). If it does not exist yet, start it from the latest `main`: `git switch main` then `git switch -c week/YYYY-MM-DD`. If last week has not been merged, ask Zach first.
2. Create `docs/branches/week-YYYY-MM-DD.md` (slash becomes a dash) from the template below and keep it current while you work. Update it in the same commits as the code.
3. Commit small and often on the branch, with plain messages.
4. At the end of the week, remind Zach and list the SQL files he must run. Do not merge to `main`, and do not push, until Zach says so. He can ask for an urgent fix to go out earlier.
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
