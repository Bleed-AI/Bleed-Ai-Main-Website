# The lab kit
`<Scene room?>` = a section. Inside: `k-in` (1,240 px), `k-h1/h2/h3/p/cap/num`, `k-btn`, `k-link`, `k-sheet`, `k-win`, `k-red` (the red sheet, positioned by you).
Moves: `k-lay` (sheet lands, `--i` for order), `k-slide` (red sheet, `--from`), `k-line` (a line at a time, `--i`), `k-swap` (put on content with a `key` that changes).
Real pieces of work live in `exhibits/`. Use them before making your own; a new one that others could use goes there too.
A version is `src/components/lab/<section>/<Id>.tsx` (default export, no props) with its own css next to it, prefixed by section and id, e.g. `.heroA-`.
