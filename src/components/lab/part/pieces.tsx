/** EXAMPLE pieces for the approval screens: the made-up company of the exhibits (Leo Marsh, Harrow Lane Staffing). Nobody's real work, no client's trade.
 *  The screen itself is our real client app (campaign-master apps/client-app: app.js wDetail, studio.js readyCard, the "What should change?" box), same words on the buttons. */
import type { ReactNode } from "react";
export type PieceKind = "post" | "article" | "emails";
export type Waiting = { id: PieceKind; kind: string; title: string; when: string; done: string; text: string[]; short: string[]; checks: string[] };
export const WAITING: Waiting[] = [
  {
    id: "post", kind: "LinkedIn post", title: "The pay was in line fourteen", when: "Goes out Thu, Jan 14, 8:30 AM", done: "Goes out Thursday, 8:30",
    text: ["A warehouse called us in November. Their night shift ad had been up for seven weeks.", "I read it. The first three lines were about the company. The pay was in line fourteen.", "We moved the pay to line one and the start time to line two. Same job, same money.", "If your ad isn't working, read the first line out loud. Would you stop for it?"],
    short: ["Seven weeks, one night shift ad, hardly anyone applied. The pay was in line fourteen.", "We moved it to line one.", "Read your first line out loud. Would you stop for it?"],
    checks: ["Sounds like Leo", "Every number has a source", "Nothing you told us not to say"],
  },
  {
    id: "article", kind: "Article", title: "How long does it take to staff a night shift?", when: "Goes live Fri, Jan 15 on your blog", done: "On your blog Friday",
    text: ["Most warehouses start looking four weeks before they need people. For nights, that's about four weeks too late.", "Here is what the wait looks like, week by week, and the two things that shorten it."],
    short: ["Start eight weeks before you need people on nights. Here is why, week by week."],
    checks: ["Answers the question in the first lines", "Every number has a source", "An AI assistant can read the page"],
  },
  {
    id: "emails", kind: "Email campaign", title: "First email to 214 warehouse managers", when: "Starts Mon, Jan 18", done: "Starts Monday",
    text: ["Dana,", "Eleven night shift jobs went up for Grove City in nine days. Your first site took about four months to fill, going by the old ads, and peak season is closer than that.", "We staffed two pet food warehouses in Ohio last year, nights included. Want the plan we used there?", "Leo"],
    short: ["Dana,", "Eleven night shift jobs in nine days, and peak season is close. We staffed two warehouses like yours last year.", "Want the plan we used?", "Leo"],
    checks: ["Short enough for Outlook", "Every address checked", "Nobody who asked us to stop"],
  },
];

/** The picture on the post: a job ad as fourteen lines, the pay at the bottom. */
const AdPicture = () => (
  <div className="pt-ad" role="img" aria-label="A job ad drawn as fourteen lines. The pay is the last one.">
    <b>Where we found the pay</b>
    <ol>{[88, 74, 91, 60, 83, 70, 94, 66, 80, 58, 86, 72, 63].map((w, i) => <li key={i}><i style={{ width: `${w}%` }} /></li>)}<li className="is-pay"><span>$23.50 an hour, nights</span></li></ol>
  </div>
);
/** The picture in the article: weeks as bars. */
const WeeksPicture = () => (
  <div className="pt-weeks" role="img" aria-label="Eight weeks as eight bars: find people, talk to them, first shift, full crew.">
    {[["1 to 3", "Find people who want nights", 3], ["4 to 5", "Talk, check, agree", 2], ["6", "First shift", 1.4], ["7 to 8", "Full crew", 2]].map(([w, t, n], i) => <p key={i} style={{ flexGrow: 1 + (n as number) }}><span>Week {w}</span><b>{t}</b></p>)}
  </div>
);
/** How the piece will look where it lands, the way the app shows it. */
export function Preview({ p, v2 }: { p: Waiting; v2: boolean }): ReactNode {
  const t = v2 ? p.short : p.text;
  if (p.id === "post") return <div className="pt-post"><p className="pt-who"><i aria-hidden="true">L</i><span><b>Leo Marsh</b><small>Harrow Lane Staffing</small></span></p><div className="pt-text">{t.map((x) => <p key={x}>{x}</p>)}</div><AdPicture /></div>;
  if (p.id === "article") return <div className="pt-site"><p className="pt-url">harrowlanestaffing.com/blog</p><div><h4>{p.title}</h4><small>By Leo Marsh</small>{t.map((x) => <p key={x}>{x}</p>)}<WeeksPicture /></div></div>;
  return <div className="pt-mail"><p><span>To</span>Dana Whitlock, Brindlewood Pet Food</p><p><span>Subject</span><b>night shift, Grove City</b></p><div className="pt-text">{t.map((x) => <p key={x}>{x}</p>)}</div></div>;
}
export const Tick = ({ s = 18 }: { s?: number }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
export const Pen = ({ s = 18 }: { s?: number }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19 4 20z" /></svg>;
