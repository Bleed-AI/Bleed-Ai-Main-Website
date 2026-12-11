# Homepage hero and first sections: less text, real visuals

Created: 2026-12-11 · Last updated: 2026-12-11 · Author: Claude (spin-off of the Direction session, Notion 432ddcc6)

## Problem

Taha, 11 Dec: "looking at my website hero section ... on a laptop, it's just too text-heavy ... Even if you scroll down, there's a lot." The live hero at 1440 carries about 130 words above the fold: a mono slug line, a 3 line headline, a 5 line paragraph with 5 bolded services, a boxed price row in mono caps, a button, a link, a 2 line sub, and a rating row. Below it come a stats strip, four text cards, four large examples each with a paragraph, and three step cards with paragraphs.

**Who reads it:** the founder or marketing lead of a B2B company (often arriving from our cold email or a Shortlisted pack), on a laptop, deciding in 5 seconds whether this is for them. **What they must get in 5 seconds:** what we do, that it is done for them, and that they can start free. **The one action:** Get 2 free weeks (the existing primary door, `TRIAL` in `src/lib/slots.ts`; never the word "trial" on a button, DECISIONS #110).

**Constraint:** the positioning may change on 12 Dec (leading candidate: the Shortlisted problem, getting authority-hungry B2B companies named by AI assistants). So the headline and subline live in ONE file (`src/lib/hero-copy.ts`) with two named variants and a one-line switch.

**Size:** Big (a website page). Upgrade, do not overturn (protocol 0.7): the brand stays (dark ink, Bleed red, Clash Display, the italic serif accent). The lesson from 2026-11-17 (protocol 0.8, "Brand signature wins"): a hero stripped of its signature scored 8 and 9 with judges and was still rejected as "boring and plain and generic". So this plan cuts WORDS, not character.

## References (`refs/`, captured 2026-12-11 at 1440 with the same script as the before shots)

| Ref | Kind | What we take |
|---|---|---|
| `siegemedia-1440-fold.png` (siegemedia.com) | Agency, GEO (the Shortlisted world) | A whole hero that is one sentence and one button. Proof (logos) sits under it, not inside it. |
| `directive-1440-fold.png` (directiveconsulting.com) | B2B agency | Headline + one line + button over a real photo; shows how far a B2B agency can cut. Its second button is what we drop. |
| `designjoy-1440-fold.png` (designjoy.co) | Productized subscription service (closest model to ours) | Headline plus "Pause or cancel anytime" is the entire left side; the price story moves to a card. One italic serif word as character (same move as our accent). |
| `superside-1440-fold.png` (superside.com) | Creative service | Sells a service by SHOWING the work right under a short headline, not by listing it. |
| `profound-1440-fold.png` (tryprofound.com) | AI search platform (the Shortlisted world) | Short headline, one button, then the real product UI as a wide frame that bleeds below the fold. |
| `linear-1440-fold.png`, `attio-1440-fold.png` | Craft (product sites) | Left-aligned two-line headline, the real app as the hero picture, dark surfaces made of lighter panels instead of glows. |
| `clay-1440-fold.png` (clay.com) | B2B GTM | The split top row: big headline left, the one-line explanation and the button right. Keeps a two-line headline from needing a paragraph under it. |

Rejected: `refs-rejected/animalz-1440-fold.png` (site did not load).

## Three directions (all inside the existing brand)

**A. One line, then the real thing (Profound, Attio, Clay).** Headline (2 lines, at most 8 words) left, a one-sentence subline + the one button + one price line right. Under it, a wide frame of the real client app (app.bleedai.com, the "Shiftlark" example space) showing a LinkedIn post the client just approved. Then a numbers strip, then the work as four pictures with 3 to 6 word captions, then three steps as one line each beside a second app shot.
- Display: Clash Display 600. Body: Instrument Sans (site-wide body face; see slop risks). Accent: Instrument Serif italic on 2 or 3 words.
- Colour: ink `#07070d`, panel `#11111a`, text `#f2f1ee`, accent Bleed red `#B1130F` (button) and `#ff5a52` (the italic words only).
- Signature element: the real app in a browser frame, tilted 0 degrees, cut off by the fold so the page invites a scroll.

**B. Type only (Siege Media, Designjoy).** A very large two-line headline and one button, nothing else above the fold; pictures start in section 2.
- Lightest possible fold, and the brand's type would carry it. But a visitor would not see what they GET until they scroll, and "show, don't describe" is the house rule (feedback: show examples, not descriptions).

**C. Answer first (Shortlisted-native).** The hero picture IS an AI answer naming the client first, the headline above it.
- The most direct picture of the Shortlisted promise, but it hard-wires the hero to a positioning that is not decided until 12 Dec, and an answer card is a mock, not a screenshot of something we run.

**Pick: A** (later changed: judge round 1 moved the client app out of the hero, which now shows the work, an AI answer and a LinkedIn post; the app screen moved to the team section), with C kept as the switchable variant: when the hero copy is set to `shortlisted`, a small example AI answer card overlaps the app frame (same fictional client as the app shot, labelled Example), so the 12 Dec decision changes one line, not the layout. A beats B because the buyer sees the product in the first 5 seconds; it beats C because it shows something real and survives either positioning.

## Tokens (numbers)

- Type scale (px): headline 76 / line 0.98 at 1440 (`clamp(44px, 5.6vw, 80px)`), 44 at 390; section titles 40 (28 on phone); subline 19 / 1.5; captions 15; small 13. Numbers `tabular-nums`.
- Spacing step 8: section padding 96 desktop, 64 phone; hero top 72.
- Radius by role: app frame 18 outer, screenshot inside 18 minus 10 padding = 8 (concentric); example tiles 16; button 999 (the site's existing pill, kept for consistency with nav and other pages).
- Borders: `rgb(255 255 255 / .08)` alpha, never solid hex. Shadows only under the app frame, tinted with the red ink (`rgb(120 10 8 / .35)`), nowhere else.
- Red appears on: the button, the 2 or 3 italic accent words. Nowhere decorative.

## Layout sketch

```
1440:
[nav]
| The last marketing team        |  LinkedIn posts, articles, AI search and   |
| you'll ever hire.  (italic red) |  outreach for B2B companies. ...           |
|                                 |  [Get 2 free weeks, done for you ->]       |
|                                 |  $495 a service a month. Every 4th free.   |
[ app.bleedai.com frame: approved LinkedIn post, wide, cut by the fold ]
[ 5.0 Clutch Upwork TechReviewer | 85 five-star reviews | 85+ campaigns | 12+ industries ]
Four ways buyers find you
[AI answer][LinkedIn post][Inbox reply][Site calculator]   caption 3-6 words + link
How it works
[1 Start free ... ][ app shot: approved article ]
[2 We make it, you approve it]
[3 Keep what works, swap the rest]
(then the existing proof sections, unchanged)

390: everything stacks; headline, one line, button, price line; app frame full width; tiles one per row.
```

## Slop risks for this piece and how the plan avoids each

| Risk | How it is avoided |
|---|---|
| Centred hero with 2 buttons | Left-aligned, ONE button; the call link moves out of the hero (it stays in the nav menu, the final CTA and the trial page). |
| All-caps tracked mono eyebrow above every heading (the live "01 DONE-FOR-YOU MARKETING") | Removed from the hero and the new sections. |
| Glow blobs, pulsing "RUNNING" dot, crop marks | The hero keeps only the existing red ink gradient + grain (brand signature); no new glow, no pulsing dot, no crop marks. |
| 3 identical icon cards | The four tiles are four different real-looking screens (chat, feed, inbox, site), not icons. |
| Fake UI made of grey boxes | Hero uses a real screenshot of the client app; the four examples are the detailed, labelled ones already on the site. |
| Numbered markers on non-sequences | Numbers only on the three steps, which are a real sequence. |
| AI-default fonts (Instrument Sans body, Instrument Serif accent are on the list) | Kept on purpose for this pass: they are the live site's fonts on every page, the italic accent is a chosen brand signature (protocol 0.8), and a font change belongs to the branding row next week, not to a hero spin-off. Flagged as an open item. |
| Invented stats | Only rows that are on BOTH the live site and `PROOF-AND-CREDIBILITY.md`: 5.0 on Clutch, Upwork and TechReviewer; 85 five-star reviews; 85+ campaigns; 12+ industries; and, in the Shortlisted variant, the AI search study ("providers", 80 answers). The live strip's "$796K+", "10K+" and "48hr" are dropped (not on the proof sheet; 48hr conflicts with the 1 Dec ruling). |
| Em or en dashes | Zero in new copy; checked by the slop gate and `scripts/check-public-words.cjs`. |

## What this pass does not change

The proof sections (RepliesMarquee, Testimonials, ResultsMarqueeTest with `id="results-section"`, veto D12), Founder, FAQ, final CTA, footer, every other page, the fonts, and production. HybridPackage ("Found and Booked") stays where it was, after the new sections; it is the next candidate for the same treatment.

## Update, same day: the 11 Dec positioning (direction DECISIONS #5, #9, #10)

Taha's rulings arrived mid-build (campaign-master `clients/bleedai/strategy/direction-2026-12/DECISIONS.md`). What changed in the build, and why:

| Ruling | Change on this branch |
|---|---|
| #5 Lead with being seen and named; reaching buyers on LinkedIn and email is part of the SAME story; outbound alone can still be bought | New default hero words (`seen` in `src/lib/hero-copy.ts`): "When buyers ask who to hire, it's you". The example AI answer card now shows in the default hero. Section 2 became ONE goal ("One goal: buyers pick you") with four sides of it: named in AI answers, seen on LinkedIn, in front of the right buyers (outbound inside the story), checked every month. Each tab still links to its package page, so outbound stays buyable alone. |
| #9 It must read as a team, not a software subscription; every plan has call support | Hero line with Taha's photo: "Every plan includes calls with Taha and the team." The steps section is now "A team that does the work"; step 3 is "Talk to us any time". |
| #10 Sell one objective powered by several services, not a menu | No list of services in the hero; the subline names three things the team does for one result. The Inbound Engine calculator left the homepage story (its package page is unchanged). |
| The 12 Dec session may reword it | Words stay in `src/lib/hero-copy.ts`. `positioning/POSITIONING.md` did not exist when the copy was written, so the `seen` words are mine (7 word headline). The old line (`team`) and the AI-only line (`shortlisted`) remain as switchable variants, previewable with `/?hero=team` and `/?hero=shortlisted`. |

A fourth example was added for the "checked every month" tab: `src/components/home-v3/ScoreboardExample.tsx`, the shape of the monthly AI search check for the same invented client (Northwind Audit), inside the tab panel, which is labelled "Example client (invented): Northwind Audit". Its results are invented on purpose and are not a claim.

## Judge rounds (fresh helpers who saw only the screenshots)

| Round | AI-tell hunter | Eye path | Award and craft | What changed after it |
|---|---|---|---|---|
| 1 | 7 | 7 | 7.7 | The client app screenshot left the hero: as the hero picture it read as "software", and its trial notice ("you post it yourself") contradicts "done for you". The hero now shows the work (AI answer + LinkedIn post, one invented client). "B2B" added to the subline. Rating line added to the hero. Left edges aligned to the nav. Stats strip lost "85+ campaigns" (two 85s read as filler). Step 3 made a real step. Text contrast raised. |
| 2 | one judge covered both lenses: 7 (tells) and 7 (eye path) | | 7.7 | Showcase panel made flat (no second glow), cards top-aligned, the "Example client (invented)" label moved to the top of the panel. Stats strip removed from the page (it repeated the hero rating; file kept). Tabs open on the monthly scoreboard so the hero's ChatGPT answer is not repeated first; tabs are a 2x2 grid on phone (no hidden sideways scroll); inactive tab text brighter. The small app strip in the team section replaced by a legible crop of a post written for the client, with the Approved notice. |

No round reached 8 on every judge, so by the protocol this is NOT ready to ship; it is a branch to look at. The judges were told not to mark down the brand accent or the fonts, and they did not. What kept them at 7 was craft: the right column starting above the headline, small grey text on the red glow, the same examples repeated (hero and tabs), the app screen too small to read, phone orphans, a stats strip that repeated the rating, and the invented example being easy to misread as our own brand. The round 2 fixes target those and were not re-judged.


## Update, later the same day: POSITIONING.md landed

`clients/bleedai/strategy/direction-2026-12/positioning/POSITIONING.md` (campaign-master, a draft for the 12 Dec session) arrived after the judge rounds. Per the coordinator, its option 1 is now the default hero words (`answer` in `src/lib/hero-copy.ts`): "Buyers ask ChatGPT first. Are you in the answer?" with "A team that does the work: articles AI can quote, your LinkedIn posts, outreach to the buyers asking." That file also recommends ONE button, "Book 15 minutes with Taha", instead of the 2 free weeks; the branch keeps the live 2 free weeks button and adds a one-line switch (`BUTTON` in the same file) because the button is a Saturday decision, not a wording change. Its option 1 pictures an answer where YOUR name is missing; this hero shows the example client named. Both are one-file changes. The `seen` words stay as a variant (`/?hero=seen`).
