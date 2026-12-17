# Changelog

Milestone-level summary, not a commit-by-commit mirror — `git log` already is that. Grouped by working session; each entry names the theme, not every individual commit.

## 2026-12-17 — README test tiers, dependencies, and two clearer lines

- Line 156:  Tier 2 can no longer run, but Tier 3 runs against the sample data (30 of 34 passed on 2026-12-14); Tier 1 still runs.  Line 38:  jsdom is one of three test-only dependencies, not the only one.
- Line 44 says the headers are not read when the app runs on your own computer; line 38 lists page-signup.js among the tested page modules.
- Docs only:  nothing was deployed.

## 2026-12-14 (tenth) — Eight README lines made accurate

- Four corrections:  line 7 no longer says the team paused on 30 September 2026 (work paused in late September; 30 September is when the checks were switched off); line 146 no longer says the hand deploy used the deploy job's steps; line 44 names https://esm.sh in the Content-Security-Policy; line 48 no longer says the old tables had no RLS policies.
- Four clarifications:  line 36 says "based on" the team's schema; lines 48 and 92 say the app was "set to use" the shared database until 2026-12-08, with sign-up emails from 2026-09-04; line 5 says "after a brand audit."
- Docs only:  nothing was deployed.

## 2026-12-14 (ninth) — Four README lines in the right tense and clearer

- Line 43 now says the 404 page stopped the offline helper from installing from 2026-09-05 until the fix went live on 2026-12-13; line 45 says the switched-off live-database schedule "ran."
- Line 7 says the team paused its work on TaskLocal, not "the project," which in Supabase terms means the database; line 92's last two sentences are swapped so that "that error" points at the email rate limit.
- Docs only:  nothing was deployed.

## 2026-12-14 (eighth) — README dates follow the app's settings history

- Lines 7, 29, 48, and 92 said the app used the shared database until the end of September 2026; the app's settings file pointed at it until 2026-12-08.  They now say late August 2026 to 2026-12-08, and line 7 notes the 30 September pause.  Lines 58 and 156 now say the database was found offline on 2026-12-08.
- Line 7 says "has run" and names mock mode; line 25 names this product "Customer Booking."
- Docs only:  nothing was deployed.

## 2026-12-14 (seventh) — Two overstatements in the demo record, each given a dated note

- PRESENTATION.md said, as fact, that a booking made in B is "immediately visible to D"; the same file's Staged example and Definition of done say no one confirmed that before the demo.  A dated note now says so.
- The Definition of done ticks "All four products' live deployments are reachable and loading real data," but the same file records that Product C still ran the old build and that no one confirmed Product D could read data.  A dated note now says three of five criteria stayed open, not two.
- Docs only:  nothing was deployed.

## 2026-12-14 (sixth) — One README date made consistent, and one heading updated

- README line 92 (changed earlier today) said the app used the shared database until 2026-12-08; lines 7, 29, and 48 say until the end of September 2026.  Line 92 now matches them; 2026-12-08 is when the database was found no longer answering.
- The heading of "2. Set up the real backend (Supabase)" no longer says "not needed for the current presentation."
- Docs only:  nothing was deployed.

## 2026-12-14 (fifth) — Last present-tense README lines dated, and a note on the demo script's filters

- README line 92 said sign-up sends confirmation emails; that was true while the app used the shared database, and demo mode sends none.  Lines 102, 103, and 181 described a smoke test, a deployment on every push, and a weekly performance check, all switched off since 2026-09-30; each now says so.
- PRESENTATION.md:  the demo script stays as the record of what was said, with a dated note that the app filters by search text, service type, and maximum hourly rate only, and that no step vets providers.
- Docs only:  nothing was deployed.

## 2026-12-14 (fourth) — README filters line, dated workflow lines, and the presentation record

- README line 22 said customers can browse vetted listings and filter by availability; the Browse page has Search, Service type, and Max hourly rate only, and nothing vets providers.  It now describes the filters the app has.
- Four README lines (45, 76, 103, 179) described workflows that have been switched off since 2026-09-30 as if they still run; each now says so.  The accessibility tests still run with the unit tests.
- PRESENTATION.md now says that "today" and "live" mean the demo days, because the shared database was found no longer answering on 2026-12-08, and its pointer to the Architecture section names the README.
- Docs only:  nothing was deployed.

## 2026-12-14 (third) — README brought up to date with the paused project

- Three lines no longer described the project:  line 29 said the four products share a live database and called PRESENTATION.md the current status; line 97 said listings load without a page size (they load 24 at a time since 2026-09-03); line 101 said the CI deploy job is the only path to production (updates go out by hand since the pause).
- Four small slips:  Section 4 now says that only Tier 1 can run while the shared database no longer answers; line 52 counts 42 bookings, not 42 listing IDs; line 38 points below, not above; line 177 describes the visual screenshots correctly.
- The repository's About line now describes the project.
- Docs only:  the live site does not use these files, so nothing was deployed.

## 2026-12-14 (later) — Three stale README lines corrected, and the empty-slot message spans the slot grid

- README line 37 pointed to a pending-migration note, but the sign-up trigger was applied to the shared database on 2026-09-04.  Line 98 said Product C had not shared a repository, but line 26 links it.  Line 171 said `known-issues.test.mjs` holds a failing test, but it has held 0 tests since 2026-09-04.
- Listing page:  when a listing has no open time slots, the message was squeezed into one 160px column of the slot grid.  It now spans the whole grid row (`frontend/css/styles.css`).  Checked on a local copy in demo mode (`lst_214104`):  178px wide before, the grid's full 920px after.  The service worker saves the new style file at the next online visit, so no cache-name change is needed.
- Unit tests:  151 total, 150 pass, 1 skipped.
- Deployed by hand at 01:48 ET from main (`afbdcae`, pull request #15); before deploying, all 79 built files were compared with the live site, and only `css/styles.css` differed.  Offline booking re-tested on the live site the same minute and passed; the three offline screenshots of 14 December come from that run.

## 2026-12-14 — README:  a paused-checks note replaces the failing badge, and no payments

- The Tests badge stayed red:  the last scheduled runs (2026-09-28 to 2026-09-30) failed just before every workflow was switched off on 2026-09-30.  A plain line now says the checks are off while the project is paused and gives the local unit-test result (151 total, 150 pass, 1 skipped).
- The Overview said that TaskLocal takes a commission on each booking, and Product B's line said that customers pay for services.  The app has no payment code, so the commission is now described as the business plan, and Product B's line says that customers book services.
- Docs only:  the live site does not use these files, so nothing was deployed.

## 2026-12-13 — Offline support fixed and deployed to the live site, and every listing opens offline

- On the live demo the service worker has not installed since 2026-09-05:  `vercel.json` redirects `404.html` to `/404`, which answers 404, and `cache.addAll` cancels the whole install when any file fails. Checked on the live site:  no service worker, 0 files saved. Before that date, the install saved every page as a redirected response (`page.html` → `page`), which a page load refuses. Now `404.html` is not saved, each file is saved without the redirect mark (headers kept), and the cache name is v5 (`frontend/sw.js`).
- Offline, a listing opened only if that exact listing had loaded online before. A page load with no exact saved copy now tries the same page under any query string, so the saved `listing.html` serves every listing; an exact saved copy still wins.
- The live host's short addresses (`/`, `/listings`, `/listing?id=...`) now fall back to the page saved under its `.html` name, so reloading a page offline works.
- Checked with the server stopped, on a local server that redirects exactly as `vercel.json` does:  before, no service worker; after, all 31 files saved, 55 of 55 listings opened offline with the right title, a listing never opened online was booked offline in demo mode, and `/`, `/listings`, `/listing?id=...`, `/bookings` and `/signup` all opened offline.
- New `frontend/js/sw.test.mjs` (7 tests) loads the real `sw.js`; 3 of them catch the old behavior (any-listing fallback, short addresses, redirect mark), and one checks that the install still fails when a file is missing, as before.
- Unit tests:  151 total, 150 pass, 1 skipped.  All tiers:  205 (151 + 20 + 34).
- Deployed by hand the same day from main (`1c3ea6c`, pull request #12) with `vercel pull`, `vercel build --prod` and `vercel deploy --prebuilt --prod`, because every GitHub Actions workflow is still off. Before deploying, every file in the build was compared with the live site; only `sw.js` and the new `js/sw.test.mjs` differed. No workflow, schedule or Dependabot setting was turned back on.
- Checked on the live site after the deploy:  the service worker activated with all 31 files saved (0 before). With the browser's network blocked and nobody signed in, `/`, `/login`, `/listings`, `/listing?id=...`, `/listing.html?id=...`, `/bookings` and `/signup` all opened; pages that need a sign-in send you to the sign-in page, which also opens offline. Chrome's own install check (`Page.getInstallabilityErrors`) reported no errors, on desktop and on an emulated Android phone. Booking offline while signed in was tested only on the local server.
- Update, 13:49 ET:  booking offline while signed in also passed on the live site, in a test window cut off from the internet:  a listing never opened before loaded, was booked, and appeared on My bookings, and its booked slot left the listing (demo mode; the booking stayed in that test window).

## 2026-12-08 — Live demo switched to demo mode while the project is paused

- The team's shared Supabase project no longer resolves, so the live demo could not log anyone in. `frontend/js/config.js` is blank again, which runs the app's built-in demo mode on the sample data in `frontend/data/` (pull request #10).
- Every sample availability slot had passed, so all slot and booking timestamps moved 365 days later (September to October 2027), in the JSON data, its CSV mirror and the listing-page tests.
- The Dependabot config test is skipped while the project is paused; the config itself was removed on 2026-09-30.
- Unit tests:  144 total, 143 pass, 1 skipped (5 had been failing).
- Deployed by hand (`vercel pull`, `vercel build --prod`, `vercel deploy --prebuilt --prod`), because every GitHub Actions workflow has been switched off since the pause. No workflow, schedule or Dependabot setting was turned back on.

## 2026-09-05 — Fifth round of fresh-eyes review, chasing two consecutive clean passes

- **Found and fixed a real live bug**: the branded 404 page never actually loaded in production, despite being built, tested, and changelogged the day before. `vercel.json`'s error route pointed `dest` at `/404` (no file extension) — Vercel served its own generic error page instead of `frontend/404.html`, silently, since a status-code-only check can't tell "right status, wrong body" apart from correct. Fixed the route, gave `404.html` a stable id, and added the missing response-body check (plus `/signup` coverage) to `scripts/smoke-test-deployment.sh` so this class of bug can't silently recur.
- Closed a real security-invariant gap: `protect_booking_update()`'s guard checked `customer_id`/`listing_id`/`total_cost`/`booking_status` but not `created_at`, despite README documenting the trigger as blocking all of those — a signed-in customer could have backdated their own booking's timestamp via a direct API call. Added `created_at` to the same check, plus a new live test.
- Fixed an intermittent ~10% flake in `page-login.test.mjs`, reproduced by an independent review running the full suite 21 times: a fixed one-tick wait after dispatching the login form's submit event raced against the async handler under load. Replaced with a poll-based wait for the actual expected end-state.
- One more instance of the recurring seed-availability-slot-aging bug, caught by the daily scheduled check and fixed same-day (see 2026-09-04's entry for the earlier instances of this same class).
- Several rounds of doc-accuracy fixes as this and the prior day's fixes kept shifting the real numbers out from under the prose describing them — README's total-test-count claim moved 191 → 193 → 197 → 198 over two days purely from tests being added elsewhere, a live demonstration of why an independent review process is worth running repeatedly rather than once: `cleanup-deployments.sh`'s schedule claim, `known-issues.test.mjs`'s stale description of the (by-then-fixed) `safety_team` issue, and this file itself missing an entry for a day's work — twice — were all doc drift, not code defects.
- Test suite: 144 → 144 unit tests (unchanged; the day's new tests were all Tier 2, live-database checks), 198 total across all three tiers (144 + 20 + 34).
- **A second review round caught something more serious**: the `created_at` trigger fix above had been committed and its live test was passing in this repo's own CI, but the migration itself was never actually run against the shared database — a genuine "the code is right but production still has the bug" gap, not a doc mismatch. Found live (a real backdate PATCH succeeded when it should have been rejected), applied, and re-verified (all 20 Tier 2 tests passing against production; this entry first said 21/21, corrected 2026-12-08 after a recount at this commit:  16 RLS, 4 concurrency, 0 known-issues). Same review found `backend/seed_demo_bookings.sql` had likewise never been run live — one demo account (Morgan Reyes) had zero bookings, contradicting the login screen's "all four pre-loaded" claim. Applied; all four accounts now have real, varied booking history.

## 2026-09-04 — Self-service sign-up, closing the live safety_team exposure, four fresh-eyes fix rounds

- Added a real sign-up path (`signup.html`/`page-signup.js`) — until today the only way into the app was one of four fixed demo accounts. `handle_new_customer_signup` (new Postgres trigger) provisions the matching `customers`/`customer_profiles` rows the instant `auth.signUp()` creates the `auth.users` row.
- Closed two live trigger-level gaps an adversarial review found: an authenticated customer could previously set an arbitrary `total_cost` or a premature `rating` via a direct API call, bypassing the app's normal RPC/UI paths. Both fixed in `backend/schema.sql`.
- **Closed the `safety_team` privilege escalation** flagged since 2026-09-02: `alex.rivera@example.com`'s erroneous `app_metadata.role` is now cleared (confirmed `NULL` via a live query) — no longer read-*and-write* access to five shared tables through the account the README told reviewers to log in with first.
- Applied the above as one migration (`backend/sql/2026-09-04-signup-and-trigger-hardening.sql`) against the live shared database, authorized directly by the product owner. Getting it typed into the Supabase SQL Editor without corruption took real troubleshooting — an intermittent editor bug was silently swallowing newlines mid-paste; worked around by writing the statements with no embedded line breaks at all.
- Fixed a real bug the daily scheduled data-integrity check caught same-day: three seed availability slots had aged into the past across three mirrored data files.
- Two rounds of independent fresh-eyes review immediately followed the fix pass, each finding and closing one real, new problem per round: (1) an unescaped `booking_id` reaching a DOM attribute on the My Bookings page (self-XSS, RLS-scoped — CodeQL `js/xss-through-dom`); (2) `signUp()`'s mock-mode path storing a real visitor's actual password as plaintext in browser storage (CodeQL `js/clear-text-storage-of-sensitive-data`) — now hashed; (3) the sign-up confirmation message was nested inside the form element hidden on success, so it silently disappeared along with the form on the exact path a real sign-up normally takes, given this project's Supabase instance sends real confirmation emails.
- Smaller fixes: screen-reader announcements (`aria-live`) on the listings search results and empty state, a real branded 404 page (the routing already pointed at one; the file didn't exist), a three-major-version-stale GitHub Action pin corrected.
- Test suite: 123 → 144 unit tests (all passing). A further fresh-eyes review found the Tier 2/3 totals README quoted had been wrong for a while, not just stale from today — corrected to a precise, directly-verified 198 across all three tiers (144 + 20 + 34), rather than the "~191"/"~193" estimates two different sections of README previously, and inconsistently, gave.
- `frontend/sw.js`'s offline precache list was missing today's two new pages (`signup.html`, `404.html`) and `page-signup.js` — found by the same review; added.

## 2026-09-03 — Accessibility consolidation + suite-wide audit follow-through

- Added a dedicated Accessibility section to this README, and a consolidated cross-product accessibility section to the team's four-product audit report.
- Added `SCHEMA.md`: a proposed shared cross-repo reference for every table, RPC function, and RLS policy this product touches — the gap that let `bookings_safety_team_select` (Product D's mechanism) go unmentioned in this repo's own schema.
- Added `frontend/js/error-reporter.js`, wired into every page: uncaught errors and unhandled promise rejections are now kept in `sessionStorage` (readable via `window.TASKLOCAL_ERROR_LOG`) instead of vanishing with the tab.
- Added a scheduled workflow running the live-database RLS/concurrency test suite on a real cadence, closing a gap where that suite had only ever been run by hand.
- Extracted `attemptBookingInsert()` out of `createBooking()` in `frontend/js/api.js` — same behavior, easier to scan.
- Added a "definition of done" checklist to `PRESENTATION.md` and a minimal support/contact pointer to the app.
- Saved three ad-hoc Supabase SQL queries under `backend/sql/` instead of leaving them as unsaved SQL Editor tabs; running one turned up that the `safety_team` role reaches five shared tables, not the one originally documented.
- Added weekly CI trend logging for page-weight/load-time/FCP numbers, plus a real Slow-4G-throttled Playwright test. Attempted real mutation-testing coverage (Stryker) and abandoned it — its dependency tree pulls in a vulnerable `qs` with no available fix, which would have broken this repo's own `npm audit` CI gate.
- Fresh-eyes retest found and fixed two real gaps in this same day's own additions: the "Need help?" nav link and `error-reporter.js` both had zero test coverage; writing the latter's tests surfaced a real bug (`location.pathname` instead of `window.location.pathname`, the only place in this codebase not going through `window.location` explicitly). Visual regression baselines regenerated for the resulting mobile nav-height change.

## 2026-09-02 — Closing the peer-testing self-review's two deferred items

- Server-side listing search (`pg_trgm` trigram index + PostgREST `.or()` filter) replacing client-side-only filtering.
- `get_booked_slots()` RPC hides already-booked time slots from the listing page instead of only rejecting the booking attempt after the fact.
- Live-database RLS and concurrency test suites added (`frontend/js/live/`), plus a Playwright browser E2E suite — the automated test count went from ~100 offline-only to ~160 across three tiers.
- A real, live finding surfaced by that new coverage: one demo account carried an unintended `safety_team` role — reported to the team, not yet resolved pending confirmation.
- 44 stale `availability_slots` entries (aged into the past on the shared live database) found and cleared; renamed to "TaskLocal | Customer Booking" to match the other three products.

## 2026-08-29 — Demo-week fixes

- Closed a same-slot double-booking race in `create_booking_with_schedule` via a transaction-scoped advisory lock.
- Routine aged-slot cleanup (recurring theme this week — see 2026-09-02 for the fix that stopped treating it as one-off).

## 2026-08-25 – 2026-08-27 — Connecting to the shared project, demo prep

- Connected to the team's real, shared Supabase project for the first time; linked Products A and D from the README.
- Added `PRESENTATION.md` with the cross-product narrative, demo date, and run of show.
- Staged a real example booking for the demo; several rounds of clearing availability slots that aged into the past between sessions.

## 2026-08-24 — Test coverage buildout, deploy hardening

- Real-Supabase-mode test coverage for `api.js` (previously untested), DOM-level tests for every page, axe-core accessibility testing (with a real issue it found, fixed), a committed WCAG contrast test.
- Production rollback script; deploy job split into deploy-then-promote so a bad deploy can never go live before its smoke test passes.
- Demo credentials switched from real teammate identities to fictional ones — closing a real credential-hygiene gap, not a hypothetical one.
- Automated data-integrity checks added, catching two real bugs on the first run.

## 2026-08-20 – 2026-08-21 — Security headers, CI, PWA

- Strict Content-Security-Policy and complementary security headers; web app manifest and service worker for real installability/offline support.
- First GitHub Actions workflow (SHA-pinned actions, read-only `GITHUB_TOKEN`); CI-gated deploy job (later fixed after an early version broke production routing — see the deploy job's own comments in `.github/workflows/test.yml` for the full story).
- Product renamed to its full current name across every user-facing surface and the schema file header.

## 2026-08-19 — MVP

- Initial Supabase-backed customer web/mobile app; two rounds of multi-persona review fixes; shared `utils.js` (`escapeHtml`, `filterListings`) with unit tests; dark mode; atomic `create_booking_with_schedule()` RPC; branding.
