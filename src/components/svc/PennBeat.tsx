import { PENN_NOTES } from "@/lib/site-copy";

/**
 * Penn walks down the page (Taha 2026-12-16: "a cool bot that's hanging around on the homepage, going about
 * different ways as you scroll down"). Round 1 judges said a fixed corner avatar with a bubble read as a chat widget
 * and covered text, so Penn now lives INSIDE each section: on a wide screen he stands in the page margin beside the
 * heading, switching sides as you go; on smaller screens he sits on one line above the heading. He hops in when the
 * section arrives (.fade + .penn-hop), his mood matches the section, and he is always labelled as our AI assistant.
 */
export default function PennBeat({ k, side = "left", onRed = false }: { k: keyof typeof PENN_NOTES | string; side?: "left" | "right"; onRed?: boolean }) {
  const note = PENN_NOTES[k];
  if (!note) return null;
  const src = `/images/penn/face-${note.mood}.webp`;
  return (
    <>
      {/* Wide screens: in the margin, outside the text column. */}
      <div
        className={`fade penn-beat pointer-events-none absolute top-0 hidden w-[112px] flex-col items-center text-center min-[1420px]:flex ${
          side === "left" ? "-left-[132px]" : "-right-[132px]"
        }`}
        aria-hidden="true"
      >
        <img src={src} alt="" width={84} height={84} className="penn-in h-[84px] w-[84px]" />
        <p className={`m-0 mt-2 text-[12.5px] font-medium leading-snug ${onRed ? "!text-white" : "text-[var(--ink)]"}`}>{note.line}</p>
        <p className={`m-0 mt-1 text-[11.5px] ${onRed ? "!text-white/80" : "text-[var(--ink3)]"}`}>Penn, our AI assistant</p>
      </div>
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
