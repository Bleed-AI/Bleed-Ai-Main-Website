import type { CSSProperties } from "react";
import { TornEdge } from "@/components/paper/Pieces";
import hills from "./hills.json";

/**
 * Four real campaigns. The red hill on each card is the campaign's own sending curve, traced from the dashboard picture that
 * opens under it. Numbers are the ones on those dashboards, nothing else.
 */
const CAMPAIGNS = [
  { k: "saas", big: "529", what: "interested replies", who: "A software company offering a free trial", from: "952 of 11,436 people wrote back (8.32%), and 55.57% of those replies were positive.", when: "Middle of March to late April", img: "/images/home/dash-saas.webp", w: 1507, h: 667, alt: "SaaS Signup Trial Offer campaign dashboard" },
  { k: "events", big: "102", what: "interested replies", who: "Tickets for a paid conference", from: "65.8% of the replies were positive, from 17,181 people written to.", when: "Two weeks in December", img: "/images/home/dash-events.webp", w: 1558, h: 874, alt: "Paid Events Tickets Offer campaign dashboard" },
  { k: "video", big: "43", what: "replies from 423 people", who: "A video production studio selling to software companies", from: "A small, careful list. One in ten people wrote back (10.17%).", when: "The second half of April", img: "/images/home/dash-video.webp", w: 1511, h: 505, alt: "SaaS / Tech: Video Production campaign dashboard" },
  { k: "agency", big: "16", what: "interested replies", who: "An offer for marketing agencies", from: "43.2% of the replies were positive, from 1,572 people in one month.", when: "September", img: "/images/home/dash-agency.webp", w: 1558, h: 874, alt: "Marketing Agency campaign dashboard" },
];
type Note = { pre?: string; hl: string; post?: string; name: string; co: string; img?: string };
const NOTES: Note[] = [
  { pre: "Great job on the emails boss. I have a ", hl: "letter of intent coming from a big player!", name: "John Speights", co: "JAMS Media" },
  { pre: "Love to hear it, thank you again. ", hl: "First leads starting to come in", post: " after the rebuild.", name: "Hunter Owens", co: "Umbrella", img: "/images/home/hunter-owens.webp" },
  { hl: "Excited about the stats!", post: " Now it's about converting them to paid users.", name: "Jayanthi Raja", co: "Rebus AI" },
];
const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);

/** Messages from clients, word for word. */
export function Notes({ id = "replies-section" }: { id?: string }) {
  return (
        <ul id={id} className="hm-notes" aria-label="Messages from clients">
          {NOTES.map((n, i) => (
            <li key={n.hl} className="hm-note rv" style={{ "--rot": `${[-1.1, 0.8, -0.5, 0.9, -0.8, 0.6][i]}deg`, "--d": `${(i % 3) * 70}ms` } as CSSProperties}>
              <blockquote>&ldquo;{n.pre}<span className="pp-mark">{n.hl}</span>{n.post}&rdquo;</blockquote>
              <p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {n.img ? <img src={n.img} alt={`${n.name} photo`} width={40} height={40} loading="lazy" /> : <i aria-hidden="true">{initials(n.name)}</i>}
                <span><b>{n.name}</b>{n.co}</span>
              </p>
            </li>
          ))}
        </ul>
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
            <p className="pp-sub">Email is where we have counted the longest, so here are four email campaigns with their own numbers. Each red hill is how that campaign was sent. For everything else, the free first build shows you the work before you pay.</p>
          </div>
          <div className="hm-camps">
            {CAMPAIGNS.map((c, i) => (
              <article key={c.k} className={`pp-sheet hm-camp rv ${i === 0 ? "is-wide" : ""}`} style={{ "--rot": `${[-0.3, 0.5, -0.5, 0.4][i]}deg`, "--d": `${(i % 3) * 80}ms` } as CSSProperties}>
                <h3 className="pp-h3">{c.who}</h3>
                <p className="hm-big"><b>{c.big}</b> {c.what}</p>
                <p className="hm-camp-t">{c.from}</p>
                <div className="hm-hill" aria-hidden="true">
                  <svg viewBox="0 0 560 176" preserveAspectRatio="none"><path className="hm-back" d={(hills as Record<string, string>)[c.k]} /><path className="hm-front" d={(hills as Record<string, string>)[c.k]} /></svg>
                </div>
                <p className="hm-when">{c.when}</p>
                <details>
                  <summary>See the dashboard</summary>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <a href={c.img} target="_blank" rel="noopener" aria-label={`Open the ${c.alt} full size`}><img src={c.img} alt={c.alt} width={c.w} height={c.h} loading="lazy" /></a>
                  <p className="hm-out">We took out one number: the tool's own guess of what the deals are worth.</p>
                </details>
              </article>
            ))}
          </div>
          <Notes />
        </div>
        <TornEdge tone="paper" side="bottom" seed={25} />
      </section>
  );
}
