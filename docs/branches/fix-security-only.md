# fix/security-only

- Status: merged
- Started: 2026-11-30
- Depends on: none
- Database: supabase/056_security_and_study_checks.sql (already run on the live database, checked 2026-11-30)

## Goal
Put the security fixes on main now, ahead of the weekly push.

## What changed
- The database file that was run live (it also holds the study check functions, which the app starts using fully with the weekly push).
- canvas-feed stops downloading after 2 MB (source only, not deployed).

## Tested
- 056 in PGlite with stand-in tables; live functions and rules checked read only.

## Left to do
- Deploy canvas-feed when Zach asks.
