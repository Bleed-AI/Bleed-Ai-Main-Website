# bleedai.com homepage: before and after (redesign branch)

Created: 2026-12-11 · Last updated: 2026-12-11 · Author: Claude (spin-off of the Direction session, Notion 432ddcc6)

**What this is.** A safe copy of the website where the hero and the first sections are rebuilt with far less text and real pictures of the work. Branch `redesign-hero-2026-12`, in its own folder `C:\Users\taha0\Claude_Projects\Bleed-Ai-Main-Website-redesign` (a git worktree of the website repo). Nothing was pushed, nothing was deployed, `main` and bleedai.com are untouched.

## Look at it

Full-size PNGs (1440 = laptop, 390 = phone). Every path is in `C:\Users\taha0\Claude_Projects\Bleed-Ai-Main-Website-redesign\design\redesign-hero-2026-12\`:

| | Laptop 1440 | Phone 390 |
|---|---|---|
| BEFORE, first screen (live bleedai.com) | `before\live-1440-fold.png` | `before\live-390-fold.png` |
| BEFORE, long page (first 5,200 px) | `before\live-1440-full.png` | `before\live-390-full.png` |
| AFTER, first screen (default words) | `after\seen-1440-fold.png` | `after\seen-390-fold.png` |
| AFTER, long page (first 5,200 px; the redone part ends at "A team that does the work", the old page continues below) | `after\seen-1440-full.png` | `after\seen-390-full.png` |
| AFTER with the old headline ("The last marketing team") | `after\team-1440-fold.png` | `after\team-390-fold.png` |
| AFTER with the AI-only headline ("Get named when buyers ask AI") | `after\shortlisted-1440-fold.png` | `after\shortlisted-390-fold.png` |

The same PNGs are copied to `C:\Users\taha0\Claude_Projects\bleedai-campaign-master\clients\bleedai\strategy\direction-2026-12\research\11-website\`.

## Preview it yourself (local only)

```
cd C:\Users\taha0\Claude_Projects\Bleed-Ai-Main-Website-redesign
npm run build
node design\redesign-hero-2026-12\serve-out.cjs 3918
```
Then open http://localhost:3918/ (default words), http://localhost:3918/?hero=team and http://localhost:3918/?hero=shortlisted. `npm run dev` also works (http://localhost:3000/). No Vercel preview was made: the repo has no `.vercel` link in it, and the brief said local only unless a preview could not touch production.

## Swap the headline (for the 12 Dec session)

All hero words live in ONE file: `src\lib\hero-copy.ts`. Change `ACTIVE_HERO` (one line) to `"seen"`, `"team"` or `"shortlisted"`, or edit the `lead` (upright words), `accent` (red italic words) and `sub` (the line under it) of the `seen` entry. `clients\bleedai\strategy\direction-2026-12\positioning\POSITIONING.md` did not exist when this was written, so the default words are mine, built on DECISIONS #5, #9, #10.

## What changed (and what did not)

**Words, measured in the rendered page at 1440** (`design\redesign-hero-2026-12\count-words.cjs`, nav excluded). "Our words" is the pitch; "inside examples" is text drawn inside the example pictures (a ChatGPT answer, a LinkedIn post, an inbox), which a visitor sees as a picture.

| | First screen, our words | First screen, inside examples | Hero + first sections, our words | Hero + first sections, inside examples | Height of that part |
|---|---|---|---|---|---|
| Before (live) | 125 | 48 | 492 | 342 | 4,104 px |
| After, default words | 61 | 101 | 223 | 197 | 2,873 px |
| After, old headline | 52 | 101 | 214 | 197 | 2,873 px |
| After, AI-only headline | 69 | 93 | 231 | 197 | 2,924 px |

So our own words drop by about half on the first screen and by about 55% across the rebuilt part, which is also about 1,200 px shorter. (Counts taken on the build just before the last tweak, which shortened the rating line by 2 words.)

- **Hero:** one headline ("When buyers ask who to hire, it's you"), one line, ONE button (Get 2 free weeks, done for you), a line with Taha's photo ("Every plan includes calls with Taha and the team"), the 5.0 rating, then the work a buyer sees: the client named in a ChatGPT answer and a LinkedIn post written for them (invented client Northwind Audit, labelled). Gone from the hero: the mono "01 DONE-FOR-YOU MARKETING" line, the 5 line paragraph with 5 bold services, the boxed price row, the second link, the call sentence.
- **"One goal: buyers pick you"** replaces the four package cards AND the four big examples with paragraphs: four tabs that are four sides of one goal (your monthly AI search scoreboard, named in AI answers, seen on LinkedIn, in front of the right buyers), one big example at a time. Outbound sits inside the story; each tab still links to its package page, so outbound can be bought alone.
- **"A team that does the work"** replaces the three step cards: three short steps (2 free weeks, we do the work and you approve it, stay on a plan with calls included), a real screen of the client app (a post written for a client, just approved, with Ask for a change), and Taha's card.
- **Unchanged:** everything from "Found and Booked" down (proof sections, testimonials, founder, FAQ, final call to action, footer), every other page, the fonts, production.

## Checks

- **Build:** `npm run build` passes (static export, 54 pages). `node scripts/check-public-words.cjs` (the repo's own gate: no "slot", no em or en dashes on any built page): 0 failures.
- **Both widths:** no sideways scroll at 390 or 1440 (page width equals the screen in every shot). One console error on the phone shot was a third-party network timeout (QUIC), not this code.
- **Slop gate, only the rebuilt part** (`slop-gate-new-sections.txt`): 4 tells, so it reads FAIL. Two are kept on purpose: the site-wide body font (Instrument Sans) and the red italic accent words, both brand choices this pass does not change (protocol 0.8, "brand signature wins"). The other two ("same shadow on 3+ siblings" and "3-4 identical icon cards") are one element: the three 17 px LinkedIn reaction bubbles next to "Sam Okafor and 146 others" inside the LinkedIn example, a faithful copy of LinkedIn's UI, found by running the gate's own rule against each element. The gradient-text tell from the first run was real and fixed (the ChatGPT "thinking" line now pulses instead).
- **Slop gate, whole page** (`slop-gate-whole-page.txt`): 8 tells, against 10 on the live site. The extra ones (all-caps labels x48, emoji x8, glows, purple gradient) sit in the old sections below, which this branch did not touch.
- **Judges** (fresh helpers who saw only the screenshots, scores in `design\redesign-hero-2026-12\DESIGN-PLAN.md`): round 1 scored 7, 7 and 7.7; round 2 scored 7, 7 and 7.7; the round 2 fixes are in the build, not re-judged. No judge reached 8, so by the design protocol this is not ready to ship. It is a branch for you to look at.
- **Not run:** `/grill-me` (nobody to grill in this spin-off; the brief came from the 11 Dec decisions), `/impeccable critique` and `/impeccable polish` as skills (the award judge used a craft checklist instead), a real phone (shots are emulated at 390), the tab clicks (the tabs were checked by eye in the dev server, not by a scripted walk), and a Vercel preview.

## Decided for you (veto any by number)

1. Default hero words are mine ("When buyers ask who to hire, it's you"), because `POSITIONING.md` did not exist yet. Swap in `src\lib\hero-copy.ts`.
2. The price ($495 a service) left the hero and sits in step 3 of "A team that does the work", to keep the first screen light and because the 11 Dec direction aims at bigger plans. Easy to put back as one line under the button.
3. The Inbound Engine calculator left the homepage story (one goal: seen, named, reaching buyers). Its package page is unchanged.
4. The ratings strip was built and then taken off the page after the judges said it repeated the hero rating; the file stays (`src\components\home-v3\ProofStrip.tsx`).
5. "Every plan includes calls with Taha and the team" is printed in the hero, from your ruling #9 (call support on every plan for now).
6. The example client is the invented Northwind Audit used on the live site already; the one real app screen (in "A team that does the work") comes from the Shiftlark test space (invented company), with the Stripe test banner cropped off.
7. Next candidate for the same treatment: "Found and Booked" and everything below it, which still carries the old density.

## Files

- Code: `src\lib\hero-copy.ts`, `src\components\home-v3\` (HeroV3, WorkTabs, StepsV3, AppFrame, ScoreboardExample, ProofStrip unused), `src\app\page.tsx`, `src\components\home\Demos.tsx` (four examples exported, nothing else changed), `public\images\redesign\`.
- Design: `design\redesign-hero-2026-12\DESIGN-PLAN.md` (3 directions, the pick, tokens, slop risks, the 11 Dec update, judge rounds), `refs\` (8 reference screenshots), `before\`, `after\`, `count-words.cjs`, `serve-out.cjs`.
- Not committed on purpose: `out\` (the build output, tracked in this repo; rebuilt locally, left as working-tree changes so the branch diff stays readable).
