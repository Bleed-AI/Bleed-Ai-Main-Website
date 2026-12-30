# Exhibits: real pieces of work, live

Created: 2026-12-30 · Last updated: 2026-12-30 · Author: Claude (builder 1)

Windows a daily user of Gmail, LinkedIn or ChatGPT would accept, as HTML. Each lays itself out by **its own width** (container queries), so put it in a box of any size: 350 px to 1,200 px. To crop one, give the box a height and `overflow:hidden`; never scale one down. Import from `@/components/lab/exhibits`.

| Piece | Use | Good width | Useful props | Truth |
|---|---|---|---|---|
| `<EmailThread>` | one thread: the email, the reply, the answer with a plan and an agreed time | 640 to 800 | `subject`, `messages`, `fold` (oldest N as one line), `play`, `tools`, `end` | EXAMPLE |
| `<Inbox>` | a day of replies, one open | 1,000 to 1,200; under 760 shows one pane | `rows`, `open`, `messages`, `side`, `play`, `narrow="open"/"list"` | EXAMPLE |
| `<LinkedInPost>` | Taha's post of 23 Dec 2026 with its chart | 480 to 560 | `text`, `media` (node, or `null`), `name`, `line`, `photo`, `more` | REAL |
| `<ArticlePage>` | our article on email length in a browser | 760 to 900 | `title`, `lead`, `figure`, `body`, `url`, `chrome` | REAL |
| `<AiAnswer>` | what ChatGPT said on 20 Dec 2026 | 560 to 680 | `short`, `big` (names large), `play`, `bar`, `ask`, `q`, `named` | REAL |
| `<NamesChart>`, `<LengthChart>` | the two charts alone | 350 to 760 | `title` | REAL |
| `<Message>`, `<Face>`, `<Icon n>` | parts, to build your own | | | |

- `play` runs the WORK move once when the piece mounts (change its `key` to replay). Without it, everything is still. Reduced motion: still.
- Words live in `data.ts`, with the source of every real one. Example people never get a client's trade or town, and the window prints "Example" by itself. If you pass invented words into a REAL piece, pass `example`.
- The AI answer needs its date beside it, for example "A real answer from ChatGPT, 20 December 2026." It is word for word, one paragraph left out. Never put a visitor's or a client's name in it.
- No like or comment counts: we don't invent them. Penn's answers go out in the client's name (here Leo); say "Penn wrote this" outside the window.
