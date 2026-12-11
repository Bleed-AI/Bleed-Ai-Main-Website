# bleedai.com homepage: before and after (redesign branch)

Created: 2026-12-11 · Last updated: 2026-12-11 · Author: Claude (spin-off of the Direction session, Notion 432ddcc6)

**What this is.** A safe copy of the website where the hero and the first sections are rebuilt with far less text and pictures of the work. Branch `redesign-hero-2026-12`, in its own folder `C:\Users\taha0\Claude_Projects\Bleed-Ai-Main-Website-redesign` (a git worktree of the website repo). Committed locally only: nothing pushed, nothing deployed, `main` and bleedai.com untouched.

**Status: a branch to look at, not ready to ship.** No judge reached 8 (the design protocol's bar), and the slop gate reads FAIL on the rebuilt part for reasons explained under Checks.

## Look at it

Full-size PNGs (1440 = laptop, 390 = phone; the phone PNGs are at 2x, so 780 px wide). Folder: `C:\Users\taha0\Claude_Projects\Bleed-Ai-Main-Website-redesign\design\redesign-hero-2026-12\`. Copies of all of them: `C:\Users\taha0\Claude_Projects\bleedai-campaign-master\clients\bleedai\strategy\direction-2026-12\research\11-website\` (same names with the folder as a prefix, for example `after-answer-1440-fold.png`).

| | Laptop 1440 | Phone 390 |
|---|---|---|
| BEFORE, first screen (live bleedai.com) | `before\live-1440-fold.png` | `before\live-390-fold.png` |
| BEFORE, long page (first 5,200 px) | `before\live-1440-full.png` | `before\live-390-full.png` |
| AFTER, first screen, default words (POSITIONING.md option 1) | `after\answer-1440-fold.png` | `after\answer-390-fold.png` |
| AFTER, long page (the rebuilt part ends after "A team that does the work"; the old page continues below) | `after\answer-1440-full.png` | `after\answer-390-full.png` |
| AFTER, "When buyers ask who to hire, it's you" | `after\seen-1440-fold.png` (+ `-full`) | `after\seen-390-fold.png` (+ `-full`) |
| AFTER, today's line "The last marketing team you'll ever hire" | `after\team-1440-fold.png` | `after\team-390-fold.png` |
| AFTER, AI-only line with the study note | `after\shortlisted-1440-fold.png` | `after\shortlisted-390-fold.png` |
| The four tabs of "One goal", each clicked (tab 4 is outbound inside the story) | `after\tabs-1440-tab1.png` to `tab4` | `after\tabs-390-tab1.png` to `tab4` |

## Preview it yourself (local only)

```
cd C:\Users\taha0\Claude_Projects\Bleed-Ai-Main-Website-redesign
npm run build
node design\redesign-hero-2026-12\serve-out.cjs 3918
```
Then open http://localhost:3918/ and try `?hero=seen`, `?hero=team`, `?hero=shortlisted`. `npm run dev` also works (http://localhost:3000/). No Vercel preview was made: the repo has no `.vercel` link, and the brief said local only unless a preview could not touch production.

## Swap the headline or the button (for the 12 Dec session)

All hero words live in ONE file: `src\lib\hero-copy.ts`.
- `ACTIVE_HERO` (one line): `"answer"` (default, option 1 of `clients\bleedai\strategy\direction-2026-12\positioning\POSITIONING.md`), `"seen"`, `"team"` or `"shortlisted"`.
- Each variant has `lead` (upright words, a `|` forces a line break on laptops), `accent` (red italic words), `sub` (the line under it).
- `BUTTON` (one line): `"trial"` = Get 2 free weeks, done for you (live today, kept); `"call"` = Book 15 minutes with Taha (what POSITIONING.md recommends). Left on `"trial"` because the button is your Saturday call.

## What changed (and what did not)

**Words, measured in the rendered page at 1440** (`design\redesign-hero-2026-12\count-words.cjs`, nav excluded). "Our words" is the pitch; "inside examples" is text drawn inside the example pictures (a ChatGPT answer, a LinkedIn post, an inbox, the scoreboard), which a visitor sees as a picture.

| | First screen, our words | First screen, inside examples | First screen, total | Rebuilt part, our words | Rebuilt part, inside examples | Height of the rebuilt part |
|---|---|---|---|---|---|---|
| Before (live) | 125 | 48 | 173 | 492 | 342 | 4,104 px |
| After, default (`answer`) | 49 | 93 | 142 | 211 | 202 | 2,825 px |
| After, `seen` | 57 | 101 | 158 | 219 | 202 | 2,776 px |
| After, `team` | 48 | 101 | 149 | 210 | 202 | 2,776 px |
| After, `shortlisted` | 67 | 93 | 160 | 229 | 202 | 2,827 px |

Our own words drop by about 60% on the first screen (125 to 49) and by about 57% across the rebuilt part (492 to 211), which is also about 1,300 px shorter. Counting every word on the first screen, including those inside the example pictures, the drop is smaller (173 to 142): the first screen now spends its space on pictures of the work instead of paragraphs.

- **Hero:** one headline, one line, ONE button, a line with your photo ("Every plan includes calls with Taha and the team", ruling #9), the 5.0 rating, then the work a buyer sees: the client named in a ChatGPT answer and a LinkedIn post written for them (invented client Northwind Audit, labelled at the top of the panel). Gone from the hero: the mono "01 DONE-FOR-YOU MARKETING" line, the 5 line paragraph with 5 bold services, the boxed price row, the second link, the call sentence.
- **"One goal: buyers pick you"** (rulings #5 and #10) replaces the four package cards AND the four big examples with paragraphs: four tabs that are four sides of one goal (your monthly AI search scoreboard, named in AI answers, seen on LinkedIn, in front of the right buyers), one big example at a time. Outbound sits inside the story; each tab links to its package page, so outbound can still be bought alone.
- **"A team that does the work"** (ruling #9) replaces the three step cards: three short steps (2 free weeks; we do the work and you approve it; stay on a plan, with the price and calls included), a real screen of the client app (a post written for a client, just approved), and your card.
- **Unchanged:** everything from "Found and Booked" down, every other page, the fonts, production.

## Checks (tested and not tested)

- **Build:** `npm run build` passes (static export, 54 pages). The repo's own word gate (`node scripts/check-public-words.cjs`: no "slot", no em or en dashes on any built page): 0 failures.
- **Both widths:** no sideways scroll at 390 or 1440 in any shot. The long shots pin the sticky nav to the top so it does not paint over the page.
- **Tabs:** each of the four tabs clicked by script at 1440 and 390; the right tab became selected every time, and the browser logged no errors (`after\tabs-*.png`).
- **Slop gate, only the rebuilt part** (`design\redesign-hero-2026-12\slop-gate-new-sections.txt`): FAIL with 4 tells. Two are kept on purpose: the site-wide body font (Instrument Sans) and the red italic accent words, both brand choices this pass does not change (design protocol 0.8, "brand signature wins"). The other two ("same shadow on 3+ siblings" and "3-4 identical icon cards") are ONE element, found by running the gate's own rule element by element: the three 17 px LinkedIn reaction bubbles next to "Sam Okafor and 146 others" in the LinkedIn example, a copy of LinkedIn's own UI. A real tell from the first run (gradient text on the ChatGPT "thinking" line) was fixed.
- **Slop gate, whole page** (`slop-gate-whole-page.txt`): 8 tells against 10 on the live site; the rest sit in the old sections below, which this branch did not touch.
- **Judges** (fresh helpers who saw only the screenshots; details in `design\redesign-hero-2026-12\DESIGN-PLAN.md`): round 1 scored 7, 7 and 7.7; round 2 scored 7 and 7 (one judge, two lenses) and 7.7. What held them at 7 was craft (alignment, small grey text on the red glow, repeated examples, an unreadable app shot, phone orphans), and the round 2 fixes target those. Those fixes, and the POSITIONING.md words, were NOT re-judged.
- **Not run:** `/grill-me` (nobody to grill in a spin-off; the brief came from the 11 Dec decisions), `/impeccable critique` and `/impeccable polish` as skills (a judge used a craft checklist instead), a real phone (390 is emulated), and a Vercel preview.

## Decided for you (veto any by number)

1. Default words are POSITIONING.md option 1, as the coordinator asked; the hero shows the example client NAMED, where that file pictures your name missing. One file to change either.
2. The button stays "Get 2 free weeks" (live ruling of 20 Nov), not the "Book 15 minutes with Taha" that POSITIONING.md recommends; `BUTTON` flips it.
3. The price ($495 a service) left the hero and sits in step 3 of "A team that does the work".
4. The Inbound Engine calculator left the homepage story. Its package page is unchanged.
5. The ratings strip was built, then taken off after the judges said it repeated the hero rating; the file stays (`src\components\home-v3\ProofStrip.tsx`).
6. The example client is the invented Northwind Audit the live site already uses; the one real app screen comes from the Shiftlark test space (an invented company), with the Stripe test banner cropped off.
7. Next candidate for the same treatment: "Found and Booked" and everything below it.

## Files

- Code: `src\lib\hero-copy.ts`, `src\components\home-v3\` (HeroV3, WorkTabs, StepsV3, AppFrame, ScoreboardExample; ProofStrip unused), `src\app\page.tsx`, `src\components\home\Demos.tsx` (four examples exported, nothing else changed), `public\images\redesign\` (in use: `app-post-approved-card.png`; earlier crops kept, unused: `app-post-approved*.png`, `app-article-approved*.png`, `app-approved-strip.png`, `app-post-card*.png`).
- Design: `design\redesign-hero-2026-12\DESIGN-PLAN.md` (3 directions, the pick, tokens, slop risks, the 11 Dec update, judge rounds, the POSITIONING.md switch), `refs\` (8 reference screenshots; one failed capture set aside in `refs-rejected\`), `before\`, `after\` (an older shot set aside in `after\superseded\`), `count-words.cjs`, `serve-out.cjs`.
- Left uncommitted on purpose: `out\` (the build output, tracked in this repo; rebuilt locally, left as working-tree changes so the branch diff stays readable). Build logs `redesign-build*.log` and `redesign-dev.log` sit in `C:\Users\taha0\Claude_Projects\` (outside any repo).
