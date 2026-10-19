# Brew (Coffee) — suggestions

Written 2026-10-19, against `ed66dff`. The working tree has file-mode flips
only (0 content lines) before this pass.
Method: `vitest run` and `tsc --noEmit` for both tsconfigs, run with the
repo's own `node_modules`. The two failing tests were traced to their cause.
The date handling in the Shelf was read, and tracked files were scanned for
secrets. The repo is PUBLIC.

**Two fixes applied in this pass (A1, A2). Nothing else is implemented.** The
edited files were identical to `HEAD` apart from mode bits, so git is the
backup.

## Result

| Check | Before | After |
|---|---|---|
| `vitest run` (Node 26, IST) | 2 failed, 103 passed | **106 passed** (one new check) |
| `vitest run src/lib/shelf.test.ts` with `TZ=UTC` | — | 12 passed |
| `tsc -p tsconfig.app.json --noEmit` | 0 errors | 0 errors |
| `tsc -p tsconfig.node.json --noEmit` | — | 0 errors |
| Secrets in tracked files | none: `.env.example` holds placeholders; `supabase/README.md` only warns against `service_role` | — |

## Part A — findings, ranked

### A1 · BUG (medium, test environment): the saved-profile tests failed on Node 25+ — FIXED

The two "saved profile" tests failed with `expected null to deeply equal …`
and `expected 'You haven't taken the quiz yet' to be 'Your taste'`. The app was
fine. Node 25+ defines its own `localStorage` global, which is `undefined`
without `--localstorage-file`. Vitest 4.1.10 copies jsdom's window only for
keys Node lacks (`populateGlobal`), so jsdom's Storage never arrived. Every
`saveProfile` threw into its own `catch`, and `loadProfile` returned `null`.
Proof: the same file passes 29/29 under `NODE_OPTIONS=--no-experimental-webstorage`
and fails 2/29 without it. CI runs Node 22 and never saw it.
**Fix (applied):** `src/test-setup.ts` (registered as `test.setupFiles`)
installs a Map-backed Storage only when `globalThis.localStorage` is
undefined, so Node 22 keeps jsdom's own. That is 20 lines, and it uses no CLI
flag that older Node would reject.

### A2 · BUG (low): a bag added before 05:30 defaulted to yesterday's roast date — FIXED

`Shelf.tsx` seeded "Roasted on" with `new Date().toISOString().slice(0, 10)`,
which is the UTC date. `daysSince()` reads that string as *local* midnight, so
a bag entered at 01:00 IST started one day older than it was. You can edit the
field, but the default was wrong.
**Fix (applied):** `localToday()` in `lib/shelf.ts`, next to `daysSince()`,
which builds the local calendar date. Plus one check in `shelf.test.ts`:
01:00 local on 20 Oct → `2026-10-20`, and `daysSince(localToday(now), now) ==
0`.

## Out of scope

- The house style. This is the one Vite/React app here, by design for the
  community-cafe layer (`ROADMAP.md`). Not re-litigated.
- `oxlint`: `node_modules/.bin` is empty, so `npm run lint` can't run until
  `npm ci` restores the links.
