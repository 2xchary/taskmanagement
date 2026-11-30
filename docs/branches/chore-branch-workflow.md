# chore/branch-workflow

- Status: merged to main 2026-11-30
- Started: 2026-11-24
- Depends on: none
- Database: none

## Goal
Set up the rule that every update gets its own branch plus a history note, and nothing reaches `main` until Zach says everything is ready.

## What changed
- Added `docs/branches/README.md` (how to read the history, the rules, a template).
- Added this note.
- Updated `CLAUDE.md` so every new chat follows the branch workflow.
- Removed `/disconnect` from the skills list in `CLAUDE.md`: the old-laptop backup shows it belongs to the mochi project.

## Decisions and why
- One note per branch (not one shared log) so branches never conflict on the same file when merged later.
- Skills (`/createcode`, `/lockin-announcement`, `/idea`, `/disconnect`) stay outside the repo in `~/.claude/skills` and are not part of branches.
- Nothing is pushed: the existing "push only when Zach says so" rule still applies, to branches as well as `main`.

## Tested
- Docs only; no code changed.

## Left to do
- Nothing.
