# fix/security-hardening
- Status: merged to main 2026-11-30
- Started: 2026-11-30
- Depends on: none
- Database: supabase/056_security_and_study_checks.sql (after 055)

## Goal
Fix the security findings, add checks for faked study time, and a monthly strike system for forgotten timers.

## What changed
- Banner pictures are no longer removed by cleanup; posts and avatars must point at the owner's own folder.
- Study time: server-stamped arrival time, 3 day backdate window, 12 h per 24 real hours and per day, members can not delete rows.
- Shop purchases and study buddy matching lock before they check.
- Balance and posting status of others hidden; signed-out visitors lose access to some member functions.
- Strikes reset on the 1st (New York). 1 and 2 are warnings, 3rd is the admin's full call; after 3 a forgotten clock is removed automatically until the month ends. Automatic removal keeps pressed time; the admin's 3rd-strike decision applies in full (Zach: void it all).
- "Still studying?" presses are stamped by the server (still_studying) and shown on server-found flags. They do not skip the check: a press can be faked.
- Server check flags 6 h+ saved within one hour or 10 h+ in a day. It runs when the admin opens Study checks.
- canvas-feed stops downloading after 2 MB (not deployed).

## Decisions and why
- Zach confirmed: automatic only after strike 3 (`prior >= 3`), resets monthly; confirmed time counts.
- The server check only flags, never removes: it is a guess and could catch an honest long clock.

## Tested
- 056 in PGlite with stand-in tables (run twice): limits, strikes, month reset, auto-void, server check, shop, constraints.
- Live function signatures and columns compared (read only).
- Preview: admin review, strikes, auto-void, mail text, no console errors. `npm run build` passes.
- Not tested: two requests at the same instant, real storage, real row security.

## Left to do
- Zach runs 056; push and merge on Zach's word; deploy canvas-feed on request.
