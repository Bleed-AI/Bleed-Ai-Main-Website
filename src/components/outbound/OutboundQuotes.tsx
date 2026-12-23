import Reveal from "@/components/Reveal";

// Verbatim from the live site (PROOF-AND-CREDIBILITY.md section 3). Never paraphrase.
const QUOTES = [
  {
    q: "Over 100 opportunities in December alone. The targeting was precise - these were real companies that matched our ICP exactly.",
    who: "Martijn Versteeg",
    role: "Group Effort",
  },
  {
    q: "Great job on the emails boss. I have a letter of intent coming from a big player!",
    who: "John Speights",
    role: "JAMS Media",
  },
  {
    q: "From a 40% spam rate to near-zero. The technical understanding Taha brings to cold email is genuinely unlike any other agency I've used.",
    who: "Ahmad Jabbir",
    role: "TEDx Speaker and Coach",
  },
];

export default function OutboundQuotes() {
  return (
    <section className="ps-sec">
      <div className="ps-wrap grid gap-6 md:grid-cols-3">
        {QUOTES.map((x, i) => (
          <Reveal
            key={x.who + i}
            delay={i * 80}
            as="figure"
            className={`ps-card ps-taped ${i % 2 ? "ps-tilt-b" : "ps-tilt-a"} m-0 flex flex-col p-6`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--red)" aria-hidden="true">
              <path d="M9.5 6C6.5 7.2 4.5 10 4.5 13.5V18h6v-6h-3c0-2 1-3.6 3-4.4L9.5 6zm9 0c-3 1.2-5 4-5 7.5V18h6v-6h-3c0-2 1-3.6 3-4.4L18.5 6z" />
            </svg>
            <blockquote className="m-0 mt-3 flex-1 text-[16px] leading-relaxed text-[color:var(--ink)]">&ldquo;{x.q}&rdquo;</blockquote>
            <figcaption className="mt-4 text-[14px]">
              <span className="font-semibold text-[color:var(--ink)]">{x.who}</span>
              <span className="text-[color:var(--sub)]">, {x.role}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
