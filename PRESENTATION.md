# TaskLocal Home-Service — joint presentation notes

One doc pulling together how the four capstone products fit as a single suite,
for use going into the joint presentation. Lives in Product B's repo because
this is where the shared-schema migration work happened; everything below
applies to all four products, not just this one.

## The four products

| | Product | Repo | Role |
|---|---|---|---|
| A | Provider App | [Joanalbayrak-111/Tasklocal-Provider-App](https://github.com/Joanalbayrak-111/Tasklocal-Provider-App) | Providers create listings, manage availability, respond to bookings |
| B | Customer App | this repo | Customers browse, filter, and book listings |
| C | Matching Chatbot | [D-Stukes/taskLocal-chatbot](https://github.com/D-Stukes/taskLocal-chatbot) | Customers describe a job in their own words; matched to a listing |
| D | Trust & Safety Dashboard | [sarahgdykes-ux/TaskLocal-Trust-and-Safety-dashboard](https://github.com/sarahgdykes-ux/TaskLocal-Trust-and-Safety-dashboard) | Internal team reviews flagged listings/bookings |

## Demonstration date

**27 August 2026** (the project's overall conclusion was 30 August 2026, leaving
a few days' buffer to react to anything the demo surfaced). Both dates are now
in the past — this doc is kept as the run-of-show record, not a forward-looking
plan.  The shared database no longer answers (found on 8 December 2026), so
"today" and "live" below mean 26 to 27 August 2026.

## The customer journey the demo should walk through

This is the narrative that ties all four products into one story, rather than
four unrelated demos back to back:

1. **Chatbot (C):** a customer describes a job in plain language ("my sink's
   leaking, need someone this week").
2. **Matching (C → A's data):** the chatbot maps that description to a
   `service_type` and surfaces matching listings from the shared `listings`
   table, which Product A's providers created.
3. **Booking (B):** the customer picks a listing and a time slot in the
   Customer App and books it — this writes a real row to `bookings` (and
   `booking_schedules`) in the shared database.
4. **Provider side (A):** the same booking shows up in the Provider App's
   incoming-bookings view, since both products read/write the same
   `bookings` table.
5. **Trust & Safety (D):** if a booking is disputed, a rating is low, or a
   listing gets flagged, it becomes visible in the Trust & Safety Dashboard,
   which reads the same `bookings`/`listings`/`trust_safety` tables.

Products B and D point at the same live Supabase project
(`bikimbnqtvbqzprfgzfj`) today, so steps 3 and 5 above are a real, live data
flow — a booking made in B is immediately visible to D. Step 4 (A reading
that same booking live) and steps 1–2 (the chatbot matching against real
listings) aren't confirmed live yet — see "Current integration status"
below for exactly what's still missing on each.

*Note added 14 December 2026:* "immediately visible to D" above describes
what the shared tables should allow; it was not tested.  The "Staged
example" below and the "Definition of done" record that no one confirmed,
before the demo, that a Trust & Safety user could see a booking made in B.

## Staged example for the demo

The one persistent thread to carry across all four screens (see the "one
continuous example beats a continuous script" guidance sent to the team in
Slack). Already created for real, live, in the shared database:

- **Customer:** Alex Rivera (demo account, `alex.rivera@example.com`)
- **Listing:** `lst_102439`, "General Handy People Repairs," $39.40/hr, service
  type `handyman` — maps naturally to the chatbot's scripted line, "my
  sink's leaking, need someone this week."
- **Booking:** `bkg_543313`, $44.00 total (server-computed), scheduled Fri
  Sep 4, status `pending`.

**Confirmed working live:** logging in as Alex Rivera and viewing this
booking under My Bookings (Product B). Trust & Safety (Product D) reads
the same `bookings` table, so this row should already be visible there to
an authenticated safety-team user — not independently confirmed by me
(no safety-team login available), worth Sarah checking before the demo.

**Not going to work live as scripted, found while staging this:** Joan's
Provider App still shows local mock data in its Bookings tab (the
deliberate scope decision from the RLS finding — see "Current integration
status" below), not real reads from the shared database. So `bkg_543313`
exists for real, but won't appear in her app's own Bookings view. Options
before the demo: (a) Joan shows the real row directly in Supabase's Table
Editor instead of her own app's Bookings tab for that one moment, or (b)
accept that beat stays conceptual rather than literally live. Flagging
this now specifically so it isn't discovered live on stage.

## Final storyboard and script

No longer a draft — timing, speakers, and every word of the actual script,
including the handoff line between each speaker. Every transition was checked
so it lands on a word the next speaker actually uses, not just a related idea
(e.g. Sarah's opening ends on "browsing and booking a service," and Valerie's
first line is "browses and filters listings" — same word, not a paraphrase).

| Order | Speaker | Segment | Time | Running total |
|---|---|---|---|---|
| 1 | Sarah | Opening (client, target user, problem) | 2 min | 2 min |
| 2 | Valerie | Customer Booking (Product B) | 4 min | 6 min |
| 3 | Lady D | Chatbot (Product C) | 4 min | 10 min |
| 4 | Joan | Provider (Product A) | 4 min | 14 min |
| 5 | Sarah | Trust and Safety (Product D) | 4 min | 18 min |
| 6 | Valerie | Closing | 2 min | 20 min |
| — | Whole team | Q&A | 10 min | 30 min |

**Opening — Sarah:**

Imagine that you have moved into a new apartment or that your kitchen sink is
suddenly leaking and that you need a reliable, local, professional today, not
next week. Right now, finding that person means scrolling through scattered
listings, texting a few different people to compare price and availability,
and hoping that the one that you pick shows up. TaskLocal solves that problem
with a two-sided, local marketplace connecting independent, home-service
providers — the cleaners, the handymen, the movers — with the customers who
need them, earning a small commission when a booking completes. Our target
user is a busy, local resident who wants to describe what they need in plain
language, see vetted options, and book confidently without the back-and-forth.
The four of us built one, connected system to make it possible, and today we
will walk through it as one, continuous journey, not four separate apps. Let
us start where that customer experiences it first, in browsing and booking a
service, and I will hand it to Valerie to begin to demonstrate.

**Customer Booking — Valerie (Product B):**
- *What it does:* the demand-side web and mobile application where customers
  browse vetted listings, filter by service type, price, and availability,
  and securely book a time slot.
- *Note added 14 December 2026:* the app filters listings by search text,
  service type, and maximum hourly rate; it has no availability filter.  No
  step vets providers, so "vetted" here and in the opening above describes
  the plan, not the app.
- *How it works:* customer logs in and browses and filters listings; picks a
  listing and an available time slot and submits a booking; the booking
  writes to the shared database with the price computed server-side and
  status set to pending; customer sees all their bookings and rates a
  service once it's completed.
- *Transition:* "A lot of the time, customers don't know the right filter
  with which to search. They want to describe what is wrong in their own
  words, like my sink is leaking. Our chatbot lets them do exactly that, as
  Lady D will show us."

**Chatbot — Lady D (Product C):**
- *What it does:* allows a customer to describe a job in their own words
  instead of hunting through filters themselves — the chatbot interprets the
  request and matches it to live provider listings.
- *How it works:* customer types a plain-language description ("my sink is
  leaking, need someone this week"); the assistant classifies it into a
  service type and pulls matching listings from the shared TaskLocal
  database; it responds conversationally with the matches and next steps;
  the request gets logged to the shared database, visible to the rest of the
  team's systems.
- *Transition:* "All of those listings, the ones that we searched now and
  matched against, come from somewhere. Now we meet the people creating
  them, our providers, and hand it over to Joan."

**Provider — Joan (Product A):**
- *What it does:* where independent service providers turn what they offer
  into a clear, structured listing — a category, a title, a description, and
  a price — solving the first, foundational piece of the trust problem: you
  can't trust or evaluate something that isn't clearly described in the
  first place.
- *How it works:* a provider signs up and creates a profile, then creates a
  listing by selecting a service category, writing a title and description,
  and setting a price; sets availability and publishes the listing so it
  becomes visible to customers; views and responds to incoming booking
  requests, with confirmed jobs showing up in their bookings list.
- *Transition:* "Not every booking goes smoothly. Sometimes a provider or a
  customer needs to be reported or an incident needs attention. Our Trust &
  Safety Dashboard monitors those situations and is where the team takes
  action. Sarah, back to you."

**Trust and Safety — Sarah (Product D):**
- *What it does:* helps the team monitor provider and customer activity,
  identify potential safety issues, and take action when something needs
  attention — one central place to review reports instead of information
  spread across multiple apps.
- *How it works:* the Trust and Safety team member signs in and views the
  dashboard; reviews reported users, requests, or incidents that need
  attention; opens a specific report to see the relevant details and
  activity; determines whether action is needed; takes the appropriate
  action and updates the case status.
- *Transition into closing:* "By bringing these safety tools into one
  dashboard, TaskLocal can respond to issues faster and create a safer
  experience for both customers and providers. So from the moment a customer
  books, to how a listing gets created, to how we keep the whole platform
  trustworthy, it is one, connected system, not four separate ones. Valerie,
  I will hand it back to you to bring us home."

**Closing — Valerie:**

From a potentially scattered, stressful search, TaskLocal turns finding,
booking, and trusting a local home-service provider into one connected,
transparent experience for the customer, for the provider, and for the team
that keeps it all safe. In the end, this presentation is the story of how we
helped make a stranger safer to hire.

## Current integration status

- **A live, unified entry point now exists.** Sarah's Trust & Safety repo
  includes a "TaskLocal Workspace" hub, deployed at
  [tasklocal-trust-and-safety-dashboar.vercel.app](https://tasklocal-trust-and-safety-dashboar.vercel.app)
  (that's the real URL — missing the final "d" in "dashboard"), linking out
  to all four products: Customer, Provider, Trust & Safety, and
  Messaging/Chatbot. Confirmed live by loading it directly. Worth deciding
  as a team whether this is the actual opening screen for the demo.
- **Schema:** aligned across the database itself. `backend/schema.sql` in
  this repo is the schema source of truth (per agreement with the team, and
  per Product D's own README, which points back to this repo's
  `schema.sql`/`seed_data.sql`/`seed_demo_bookings.sql` for setup). The
  live database's `customers`/`listings`/`bookings` tables were migrated to
  match it exactly (keys, constraints, RLS) — see this README's "Current
  status" note under Architecture.
- **Product A (Provider App):** PR #1 merged by Joan, and **confirmed
  actually deployed** — fetched the live bundle at
  `tasklocal-provider-app.vercel.app` directly and confirmed it now loads
  `@supabase/supabase-js` via esm.sh and reads real listings. Fully live,
  not just merged. Listing creation and bookings remain local mock data by
  design (the RLS/real-auth gap already documented).
- **Product B (Customer App):** connected and verified end-to-end against
  the real database — see "Current status" in the README's Architecture section.
- **Product C (Matching Chatbot):** PR #1 (server-side proxy for Claude
  calls + live reads from `listings`) is **merged on GitHub**, but **not
  actually live yet** — checked the deployed JS bundle directly at
  `deploy-five-delta-62.vercel.app` and it's still the pre-merge build: it
  still calls `api.anthropic.com` directly with no key (found zero
  references to the new `/api/chat` proxy). So the chat feature is still
  broken in production right now, same as before the fix, even though the
  code fix itself is merged. Lady D needs to (1) set `ANTHROPIC_API_KEY` in
  Vercel as already messaged to her, and (2) trigger an actual redeploy —
  merging alone didn't do it, likely because her Vercel project isn't
  Git-connected the same way the other products' are, or a build is
  failing silently. Worth her checking the Vercel dashboard directly.
- **Product D (Trust & Safety Dashboard):** Sarah set her Supabase env vars
  — confirmed live: the dashboard now shows a real "sign in to the safety
  workspace" login screen instead of falling back to CSV demo data, which
  only happens once Supabase is actually configured. Not independently
  confirmed: that an actual safety-team login can read data through it
  (no safety-team credentials available here) — worth Sarah doing one real
  login-and-look before the demo.

## Definition of done

Added retroactively (2026-09-03, after the demo) so "did the demo succeed" has a concrete, checkable answer recorded here instead of living only in memory or scattered Slack messages. Status reflects what this doc's own "Current integration status" section above already confirmed as of the demo date.

- [x] Product B connects to the real shared Supabase project and completes one real, live, end-to-end booking (browse → book → server-computed price → visible under My Bookings) — the staged example above (`bkg_543313`).
- [x] All four products' live deployments are reachable and loading real data, not a broken build — Products A, B, and D confirmed; Product C confirmed merged but not yet confirmed redeployed (see "Current integration status").
- [ ] A booking made in Product B is independently confirmed visible in Product D's Trust & Safety view by an actual safety-team login — flagged as not independently confirmed; needed Sarah to check with real credentials.
- [x] Every speaker has a complete, word-for-word script with a checked hand-off into the next segment (see "Final storyboard and script" above).
- [ ] A unified visual identity across all four screens — explicitly not reached; recorded as an open item, not silently dropped.

Two of five criteria remained open at demo time. Recorded honestly rather than rounded up, since the value of a "definition of done" is knowing which items didn't close, not just declaring victory.

*Note added 14 December 2026:* the second item above is ticked, but "Current integration status" records that Product C's live site still ran the old build, and that no one confirmed a Trust & Safety user could sign in and read data in Product D.  So the second item was also open at demo time:  three of five criteria remained open, not two.

## Open items before the demo

- **Get Product C's merged fix actually deployed** — the PR is merged on
  GitHub, but the live site is still serving the old, broken build. Lady D
  needs to set `ANTHROPIC_API_KEY` in Vercel and trigger a real redeploy;
  see "Current integration status" above for what was actually verified.
- **Decide whether to open the demo from Sarah's TaskLocal Workspace hub**
  instead of jumping straight to Product B — it already exists and links
  all four products, which could be a stronger visual opener than the
  spoken framing alone.
- **Visual identity:** no unified branding decision was reached (B offered a
  shared visual identity; C has its own separate logo). Not a functional
  blocker, but worth a quick team decision so the four screens don't look
  like unrelated apps during a back-to-back demo.
