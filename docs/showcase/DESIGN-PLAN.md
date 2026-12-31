# The free build showcase: design plan

Created: 2027-01-01 · Last updated: 2027-01-01 · Author: Claude for Taha (night room 01)

## Problem
Today `/free-build/` is a form that shows nothing until a person writes back. The visitor should see true work on their own company first.

## References (pictures in `refs/`, on this laptop) and what each gives
| Reference | What we take | What we leave |
|---|---|---|
| Explee, the try without signing up (`explee-05`, `explee-07`) | the order: website in, findings fill in, "wrong company?", the ask at the end | side menu, ticks, grey boxes, tiny text, the pay wall, the popup |
| Cursor and Attio first screens | one very large readable piece of real work, settled within a second | their colour |
| Ragged Edge, Crosby | work 900 px and wider, hung on a grid, a number set as a poster | |
| A printer's proof table | finished sheets on one long table, checked one after the other | tape, tilt, torn edges |

## Three directions
1. **The report that writes itself.** One tall page, findings appear under each other. Honest, but it is a document, and people scroll past the moment that matters.
2. **The control room.** Index on the left, panel on the right. That is Explee, and every software demo.
3. **The long table (picked).** All pieces lie on one long white table. The visitor's address is typed straight onto the first sheet, in letters 84 px high. Each finding is the next sheet, and the camera moves along the table to it. The red sheet of our kit stays under whatever is in front of you.

**Why 3 fits:** a founder judges us by finished things, so the page is made of finished things. The field and the first piece of work are the same object, so there is no jump from "form" to "result".

## Signature
The camera move along one table with the red sheet standing still underneath. One move, 900 ms, `cubic-bezier(.77,0,.18,1)`. Nothing else on the page slides sideways.

## Tokens (from `src/components/lab/kit/kit.css`, no new colours)
White `#FFFFFF`, paper `#F4F1EA`, ink `#17171A`, grey `#5B5B66`, red `#C4161C`. Font: Plus Jakarta Sans, as on the whole site. Sizes: typed address 84/88 desktop and 38/42 phone, H1 72 and 40, step headline 52/56 and 32/36, names in step 3 44/52 and 28/34, body 18/28, captions 14/20. Nothing under 14. Sheets 2 px radius, app windows 12, buttons 8. Shadow only on the piece in front.

## The six stops
| # | Headline (their data in brackets) | The piece | While it works |
|---|---|---|---|
| 1 | You sell [x] to [y]. | Their own page: the sheet with their address, the lines we read on it, the telling words marked by the red sheet | Their address lands as the title of the sheet at once; beside it, what the next minute brings |
| 2 | Then somebody like that asks ChatGPT this. | One very large question box, the question in it line by line, who asks above it | the sheet of stop 1 stays open to read |
| 3 | Who gets named today. | The list as a poster: names set large, marks for the assistants that named each, the visitor's own line on the red sheet in its true place, or under the list | The same poster, finished, for managed IT firms (our own count, December 2026, labelled) and each assistant's column as it comes in |
| 4 | We'd make this first. | Six finished kinds of build as sheets on the table, the pick large in front with the reason; pressing another one swaps it | |
| 5 | Here's how yours starts. | The skeleton in its real clothes: an article page, a list with a first email, a post, a calculator, an answer with an article | |
| 6 | Where should we send the finished one? | All pieces together on the table, small, with their name on top; two fields | |

## Pace
- Stops 1 to 3: the camera follows the work by itself, but only until the visitor touches anything, and it never leaves a stop before there was time to read it. From stop 3 on, only the visitor moves it.
- "Next" is always there. Every stop can be opened again from the row of six at the top.
- Reduced motion: no camera, no following; the next stop replaces the last one, on press.

## Slop risks here, and the answer
- *Three app windows in a row, all alike:* each stop has another shape (page, box, poster, spread of sheets, real format, table).
- *Fake progress:* status lines only say what is really happening ("Asking Claude the same question"), with real seconds.
- *Skeletons as grey bars:* no bars. Every section carries a sentence of what it will say.
- *Big red danger look when they are missing:* the red sheet is our mark on all six stops, so it does not mean "error" here. The line says "not in today's answers", never "you are invisible".

## What changed while building (four rounds of fresh judges)
- The first sheet is narrower before the start, so that a real finished count lies beside it.
- Stop 3 moves: first the four answers as they were given, then every name drops into its row and becomes a mark, last the visitor's own line slides in. Not named: the red row with empty rings. Named: an ink row in its true place, and the red sheet goes back underneath.
- The wait shows the first real answer about them in full as soon as it is there; the managed IT example is only for the seconds before.
- The draft stands beside today's result, which is the reason for it. That figure is never inside their article: nobody publishes a chart of being left out.
- No rank anywhere. The camera stops for good on any press, and never moves while a control on the sheet has the focus.
