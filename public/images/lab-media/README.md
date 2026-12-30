# Lab media: films and people, large

Created: 2026-12-30 · Last updated: 2026-12-30 · Author: Claude (builder 3)

This folder is served with the site. When versions are chosen, delete what is not used (the whole set is about 24 MB) and keep this file out of the live build.

## Films

**Masters:** `C:/Users/taha0/Claude_Projects/paper-films/with-ending/<film>-4x5.mp4` (1080x1350, 24 a second, the approved ending). Films with a second version use the `-v2` master.
**Status:** read from the content store on 30 Dec 2026 (`scripts/content/store.cjs --list`). Taha approved them; only one is public so far. The date is the planned LinkedIn day. Ruling in `sprint-2027-01/pages/home.md`: a film should be out on LinkedIn before it stands on the live homepage.

| Film | Status | Date | Still 1080x1350 and silent loop 864x1080 | With sound 720x900 | Used in |
|---|---|---|---|---|---|
| circle-back | **published** | 28 Dec | yes, from 33.2 s, 8 s | yes | films A B C D |
| just-say-ovens | approved | 11 Jan | yes, 13.4 s, 8 s | yes | films A C D |
| forty-chairs | approved | 18 Jan | yes, 10.5 s, 8 s | yes | films A C D |
| empty-hands | approved | 25 Jan | yes, 5.8 s, 8 s | yes | films A C D |
| said-at-dinner | approved | 8 Feb | yes, 6.6 s, 7 s | yes | films C, spare (out of films A: it says AI does not name us) |
| sunday-homepage | approved | 12 Feb | yes, 8.6 s, 8 s | yes | films A C D |
| tap-the-song | approved | 30 Dec | yes, 14.3 s, 7 s | no | films C, spare |
| still-says-valid | approved | 13 Jan | yes, 27.2 s, 7 s | no | films C, spare |
| silence-buys | approved | 22 Jan | yes, 2.6 s, 5.3 s (ends before the scene changes; nobody drawn in it) | yes, 3.3 MB | films A (first), films C, ending D |
| what-comes-back | approved | 10 Feb | yes, 17.5 s, 8 s | no | spare (out of the wall: it opens on a homicide trial) |
| email-credit-score 2 Jan · fast-friend 4 Jan · too-perfect 6 Jan · outlook-or-gmail 8 Jan · wrong-hour 15 Jan · same-question-100 20 Jan · asleep 27 Jan · two-words 29 Jan · shut-out 1 Feb · podcast-price 3 Feb · brain-bleeds 5 Feb · thirty-six-pages 15 Feb | approved | | wall only | no | films C |

Out of the wall since round 2, files kept: `what-comes-back`, `wrong-hour`, `too-perfect`. The 23rd film, "What Bleed AI does" (company page, 4 Jan), has no finished file on this laptop.

Left out on purpose: `upwork-real` and `dish-hubs` (still in review), `eighteen-minutes` and `which-one-is-me` (dropped), the samples made for a client.

- `<film>.webp` + `<film>.mp4`: the still is the loop's first frame, so nothing jumps when it starts. Every loop is under 0.75 MB.
- `sound/<film>.mp4`: the whole film, 1.9 to 2.4 MB, loaded only when somebody presses.
- `line/<film>`: five loops that open on a spoken line (films D). `wall/<film>`: still 540x675 and a 6 second loop 432x540 for all 22 (films C).

## People

| File | Where it comes from | Care |
|---|---|---|
| `martijn-video.webp` 1568x980 | A frame of his video on our YouTube channel (`ze3G9OwQcUg`), the 960x540 copy in `night-2026-12-23/rooms/01b-site-pages/`, cropped, enlarged and lightly graded | Soft at full size. YouTube's own larger pictures are the lettered cover or show Taha. A frame from the original recording would fix it |
| `martijn.webp`, `alberto.webp` 960x1200, 840x1050, grey | The portraits in our own public pitch deck (`tmp/org-cleanup/public-scan/pitch-deck/assets/proof/`), 800 and 397 px. The site already shows both men, smaller. Martijn's purple background is now grey | Alberto's is enlarged about two times |
| `ahmad.webp` 840x1050, grey | The smiling picture on the cover of his video (`zYmFS6kOFsY`), the same photo Sophiya's section uses small (265 px). Cut out by hand onto plain grey, 30 Dec 2026 | Enlarged about two times; the hair edge is drawn, not photographed |
| `ahmad-video.webp` colour | YouTube's public still of the same video | Not used yet |
| `taha-close.webp` 1280x1708 | `images/taha-anwar-desk-640.webp`, already on the site, enlarged two times | A new photo at full size would be better |
| `taha-desk.webp` 1344x1792 | `images/taha-anwar.png`, the wider original, colours calmed | Not used yet |
