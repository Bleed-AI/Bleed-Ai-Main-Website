import { PENN_NOTES } from "@/lib/site-copy";

/**
 * Penn walks down the page (Taha 2026-12-16: "a cool bot that's hanging around on the homepage, going about
 * different ways as you scroll down"). Round 1 judges said a fixed corner avatar with a bubble read as a chat widget
 * and covered text. On wide screens PennTravel rides the page margin; below 1420px (no margin) this component shows
 * him on one line above each heading instead. He hops in when the
 * section arrives (.fade + .penn-hop), his mood matches the section, and he is always labelled as our AI assistant.
 */
export default function PennBeat({ k, side = "left", onRed = false }: { k: keyof typeof PENN_NOTES | string; side?: "left" | "right"; onRed?: boolean }) {
  const note = PENN_NOTES[k];
  if (!note) return null;
  const src = `/images/penn/face-${note.mood}.webp`;
  return (
    <>
      {/* Everywhere else: one quiet line above the heading. */}
      <div className="fade mb-6 flex items-center gap-3 min-[1420px]:hidden">
        <img src={src} alt="" width={44} height={44} className="penn-in h-11 w-11 shrink-0" />
        <p className={`m-0 text-[14px] leading-snug ${onRed ? "!text-white/90" : "text-[var(--ink2)]"}`}>
          <span className={`font-semibold ${onRed ? "text-white" : "text-[var(--ink)]"}`}>Penn</span>{" "}
          <span className={onRed ? "text-white/75" : "text-[var(--ink3)]"}>(our AI assistant):</span> {note.line}
        </p>
      </div>
    </>
  );
}
