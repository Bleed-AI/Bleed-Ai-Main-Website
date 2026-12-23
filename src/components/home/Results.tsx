import type { CSSProperties } from "react";
import { TornEdge } from "@/components/paper/Pieces";
import hills from "./hills.json";

/**
 * Four real campaigns in one table, the same three counts for each. The red shape is the campaign's own sending curve, traced from
 * the dashboard picture that opens under it. Where a dashboard gives a share and not a count, the count is worked out from it.
 */
const CAMPAIGNS = [
  { k: "saas", who: "A software company offering a free trial", sent: "11,436", back: "952", yes: "529", when: "middle of March to late April", img: "/images/home/dash-saas.webp", w: 1507, h: 667, alt: "SaaS Signup Trial Offer campaign dashboard" },
  { k: "events", who: "Tickets for a paid conference", sent: "17,181", back: "155", yes: "102", when: "two weeks in December", img: "/images/home/dash-events.webp", w: 1558, h: 874, alt: "Paid Events Tickets Offer campaign dashboard" },
  { k: "video", who: "A video studio selling to software companies", sent: "423", back: "43", yes: "", when: "the second half of April", img: "/images/home/dash-video.webp", w: 1511, h: 505, alt: "SaaS / Tech: Video Production campaign dashboard" },
  { k: "agency", who: "An offer for marketing agencies", sent: "1,572", back: "37", yes: "16", when: "September", img: "/images/home/dash-agency.webp", w: 1558, h: 874, alt: "Marketing Agency campaign dashboard" },
];
type Note = { pre?: string; hl: string; post?: string; name: string; co: string };
const NOTES: Note[] = [
  { pre: "Great job on the emails boss. I have a ", hl: "letter of intent coming from a big player!", name: "John Speights", co: "JAMS Media" },
  { pre: "Love to hear it, thank you again. ", hl: "First leads starting to come in", post: " after the rebuild.", name: "Hunter Owens", co: "Umbrella" },
  { hl: "Excited about the stats!", post: " Now it's about converting them to paid users.", name: "Jayanthi Raja", co: "Rebus AI" },
];

/** Messages from clients, word for word. */
export function Notes({ id = "replies-section" }: { id?: string }) {
  return (
    <div className="hm-table">
      <ul id={id} className="hm-strips" aria-label="Messages from clients">
        {NOTES.map((n, i) => (
          <li key={n.hl} className="rv" style={{ "--rot": `${[-0.6, 0.5, -0.3][i]}deg`, "--d": `${i * 110}ms` } as CSSProperties}>
            <blockquote>&ldquo;{n.pre}<span className="pp-mark">{n.hl}</span>{n.post}&rdquo;</blockquote>
            <p><b>{n.name}</b>{n.co}</p>
          </li>
        ))}
      </ul>
      <span className="hm-sc" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/paper/scissor-under.webp" alt="" width={420} height={322} loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/paper/scissor-top.webp" alt="" width={420} height={322} loading="lazy" />
      </span>
    </div>
  );
}

/** The same messages as a part of their own, for other pages. */
export function ClientNotes({ title = "What clients write to us.", id = "replies-section" }: { title?: string; id?: string }) {
  return (
    <section id={id} className="pp-sec">
      <div className="pp-in"><h2 className="pp-h2 rv text-center">{title}</h2><Notes id={`${id}-list`} /></div>
    </section>
  );
}

export default function Results() {
  return (
      <section id="results-section" className="pp-sec is-band pp-tone-paper" data-penn="results">
        <TornEdge tone="paper" seed={22} />
        <div className="pp-in">
          <div className="pp-head rv">
            <h2 className="pp-h2">Four campaigns, counted.</h2>
            <p className="pp-sub">Email is where we have counted the longest, so here are four email campaigns with the same three counts. For everything else, the free first build shows you the work before you pay.</p>
          </div>
          <div className="pp-sheet hm-ledger rv" role="table" aria-label="Four email campaigns, the same counts for each">
            <div role="row" className="is-head"><span role="columnheader">Who it was for</span><span role="columnheader">Written to</span><span role="columnheader">Wrote back</span><span role="columnheader">Interested</span><span role="columnheader">Emails sent each day</span></div>
            {CAMPAIGNS.map((c) => (
              <div role="row" key={c.k} className="rv">
                <div role="cell"><h3>{c.who}</h3>
                  <details>
                    <summary>See the dashboard</summary>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <a href={c.img} target="_blank" rel="noopener" aria-label={`Open the ${c.alt} full size`}><img src={c.img} alt={c.alt} width={c.w} height={c.h} loading="lazy" /></a>
                    <p className="hm-out">We took out one number: the tool&apos;s own guess of what the deals are worth.</p>
                  </details>
                </div>
                <span role="cell" data-l="Written to">{c.sent}</span><span role="cell" data-l="Wrote back">{c.back}</span>
                <span role="cell" data-l="Interested" className={c.yes ? "is-yes" : "is-none"}>{c.yes || "not counted apart"}</span>
                <div role="cell" className="hm-hillc"><div className="hm-hill"><svg viewBox="0 0 560 176" preserveAspectRatio="none" aria-hidden="true"><path className="hm-front" d={(hills as Record<string, string>)[c.k]} /></svg></div><small>{c.when}</small></div>
              </div>
            ))}
          </div>
          <p className="pp-small mt-4">In rows two and four the dashboard gives a share, so &ldquo;wrote back&rdquo; is worked out from it.</p>
          <Notes />
        </div>
        <TornEdge tone="paper" side="bottom" seed={25} />
      </section>
  );
}
