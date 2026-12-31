# The free build showcase: how it goes live

Created: 2027-01-01 · Last updated: 2027-01-01 · Author: Claude for Taha (night room 01), for Sophiya

**What it is:** `/free-build/` on branch `night-showcase-2026-12-31`, built on `sprint-home-lab-2026-12-30` at commit 7cfbe88. The visitor types a website and watches six findings about their own company; name and email come last. Look: https://bleedai-freebuild-preview.vercel.app/free-build/

## What changed outside its own folder
Only `src/app/free-build/page.tsx` (one import and one line) and a new `.env.production`. Everything else is new: `src/components/showcase/`, `docs/showcase/`, `scripts/showcase-*`. Global CSS, navigation, footer, homepage and pricing are untouched. The old form is still there (`components/free-build/FreeBuildPage.tsx`).

## Steps, in this order
1. **The engine first** (campaign-master, room 02's closeout says how): it has to answer on `https://services.bleedai.com/api/showcase` and accept calls from `https://bleedai.com`.
2. Merge this branch into yours: `git fetch origin && git merge origin/night-showcase-2026-12-31`. Yours already holds the 30 December look, so only `free-build/page.tsx` can meet a change of yours: keep the `ShowcasePage` line.
3. In `.env.production`: set `NEXT_PUBLIC_SHOWCASE_API=https://services.bleedai.com/api/showcase` and **delete the line `NEXT_PUBLIC_SHOWCASE_SAMPLES=1`**. Without it the saved answers of real companies are not in the build. Check: `grep -rl "prodcel" <build folder>` finds nothing.
4. Build: `NEXT_DIST=.next-check npx next build`. If it stops with "An error occurred in next/font ... reading '1'", that is Google answering with an odd font address now and then, not our code: run it again.
5. Look at your preview address: `/free-build/`, type one company, walk to the end. Nothing is sent from any address except bleedai.com, and the page says so.
6. After it is live: type a company of ours, send it with a team address, and check that it arrived where the form's requests arrive today.

**Way back:** in `src/app/free-build/page.tsx` import `FreeBuildPage` from `@/components/free-build/FreeBuildPage` again and use it in place of `ShowcasePage`. Nothing else depends on it.

## Two links to add on pages this branch does not touch
- **Pricing into the showcase:** on `/pricing/`, where the free build is offered: "Not sure what you need? Type your website and see." to `/free-build/`.
- **Showcase to pricing:** already in place, on the last sheet after sending: "See what a month with us looks like" to `/pricing/`.
- Other pages keep working as they are: `freeBuildHref("ai", "their question")` still arrives with the build chosen and the question in the note, and the homepage's website field (`fb-site`) still fills the box.

## Free to restyle
Every size, colour and distance in `showcase.css` · the headlines and lines in `words.ts` · which finished pieces the shelf shows (`Finished.tsx`, `Shelf.tsx`) · the example beside the first sheet (`Count.tsx`).

**Two things only you can do, because they belong to the whole site:** the red "First build free" button in the header competes with the red button of the page (our judges would outline it on this page, and leave it out on a phone), and the torn paper edge above the footer does not fit the new look.

## Please keep
- The count is only a count ("came up in 2 of 4 answers today"), never a rank and never "never": three or four answers cannot carry more, and they change from day to day.
- The four assistants are named, the question can be copied, and what each one said can be opened. That is why people believe it.
- The email comes last, and nothing is asked before.
- The company we do not serve gets no reason.
- One sheet at a time can be used: the others are `inert`, so the keyboard never lands off screen.
- The camera follows by itself only up to the names, and stops for good when somebody presses anything.

## What reaches the team
The same address and fields as today's form (`send.ts`): name, email, website, `build_wanted`, `note`, route `free_build`. The note starts with what they wrote themselves, then the showcase id, the build, their corrections and what they were shown. The exit card sends the same with an empty name and a note that starts with "EXIT CARD". **Whoever handles requests has to know that one: it asks for a copy of what they saw, by email, and nothing else.**

## Checks
`node scripts/showcase-states.cjs <address> <folder>` drives 30 states and prints one line each. `node scripts/showcase-shots.cjs <address> <folder>` takes every stop at both widths. Both need an address built with the SAMPLES line. The full browser walk: campaign-master `node scripts/ux/walk.cjs --flow scripts/ux/flows/website-showcase.json --out <folder>` (branch `night-1231/01`). `node scripts/showcase-film.cjs <address> <out.mp4>` records the one minute film.

## If the engine learns to look again
When a visitor corrects what they sell, the page sends `says: "their words"` to `start`. An engine that answers with `said: true` gives new findings and the sheets change. Today's engine ignores it, so the page says that the next sheets came from the first reading and leads to the last sheet.
