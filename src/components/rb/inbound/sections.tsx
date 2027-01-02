"use client";
/* eslint-disable @next/next/no-img-element */
import { App, at, Ex, Face, Go, Head, Room, Tick, useLoop, type AppName } from "../kit";

/* ================================================================== 1. AI repeats what others say: four places, one empty line in each */
const AI_APPS: AppName[] = ["chatgpt", "claude", "perplexity", "google"];
export function AiRoom() {
  const { ref, i, go, calm } = useLoop(5, [1700, 2400, 2400, 2400, 4600], { loop: false });
  const on = (k: number) => calm || i >= k; const c = (k: number) => `ra-p ${at(k, i, calm)}`;
  return (
    <Room id="ai" tone="ink">
      <Head title="AI repeats what others say about you." sub="So we get others to say it. We ask, we chase, and we count who AI names." />
      <div className="ra-ask"><span>{AI_APPS.map((a) => <App key={a} n={a} s={26} />)}</span><p>Who should look after our cold rooms in Columbus?</p></div>
      <div className="ra-row" ref={ref}>
        <button type="button" className={c(0)} onClick={() => go(0)}><span className="ra-h">A “best of” list</span><span className="ra-w"><b>Best cold room companies in Ohio</b><span className="l">1. A rival of yours</span><span className="l">2. Another rival</span><span className={`l new ${on(0) ? "in" : ""}`}>3. Larkfield</span></span><em>Asked Monday. Chased twice. Added.</em></button>
        <button type="button" className={c(1)} onClick={() => go(1)}><span className="ra-h">A review</span><span className="ra-w"><b className="st">★★★★★</b><span className={`q ${on(1) ? "in" : ""}`}>“They came at 2 AM and saved a week of stock.”</span><span className="l">Priya, Norrland Foods</span></span><em>We ask your happy customers for you.</em></button>
        <button type="button" className={c(2)} onClick={() => go(2)}><span className="ra-h">A podcast</span><span className="ra-w"><b>Cold Chain Talk, 41</b><span className={`q ${on(2) ? "in" : ""}`}>Why freezers die in July, with Joy from Larkfield</span><span className={`ra-play ${on(2) ? "in" : ""}`}><i /><u><s /></u>24:10</span></span><em>We find the show and pitch you.</em></button>
        <button type="button" className={c(3)} onClick={() => go(3)}><span className="ra-h">A marketplace page</span><span className="ra-w"><s>Innovative cooling solutions</s><span className={`l new ${on(3) ? "in" : ""}`}>Cold rooms repaired at night, in Ohio</span></span><em>We rewrite it in the words buyers type.</em></button>
      </div>
      <div className="ra-door"><p><b>AI visibility has its own page.</b>Who ChatGPT names today, why, and what moved when we counted again.</p><Go light href="/get-recommended-by-ai/">See who AI names</Go></div>
      <Ex>Examples. Larkfield is made up.</Ex>
    </Room>
  );
}

/* ================================================================== 2. articles: a buyer's question, our real article */
const ART = [
  { q: "A salesperson or an agency?", s: "sdr-agency-vs-in-house-sdr", t: "Agency or Your Own Salesperson in 2026", how: "We added up a year of each" },
  { q: "Can ChatGPT even read our website?", s: "does-chatgpt-read-your-website", t: "Does ChatGPT Read Your Website?", how: "We knocked on 364 company sites" },
  { q: "How many times should I follow up?", s: "how-many-follow-up-emails", t: "How Many Follow-Ups?", how: "We counted our own yeses" },
  { q: "How long should my email be?", s: "cold-email-length-microsoft-spam", t: "How Long Should a Cold Email Be?", how: "We sent six lengths to 84 test inboxes" },
  { q: "Which software should we get?", s: "how-small-companies-get-recommended-by-chatgpt", t: "Two Words Knocked Pipedrive Out of ChatGPT’s Answer", how: "We asked ChatGPT 100 times" },
];
export function Articles() {
  const { ref, i, go, calm } = useLoop(ART.length, 3800, { rest: 0 }); const a = ART[i];
  return (
    <Room id="articles">
      <Head title="A buyer asks. We go and find out." sub="Every article answers one real question, with something we counted ourselves. These are ours, and live." />
      <div className="rt-g" ref={ref}>
        <div className="rt-qs" role="group" aria-label="Questions buyers ask">{ART.map((x, k) => <button type="button" key={x.s} aria-pressed={k === i} onClick={() => go(k)}>{x.q}</button>)}</div>
        <a className="rt-art" href={`/blog/${a.s}/`}>
          <span className="rt-im">{ART.map((x, k) => <img key={x.s} src={`/images/blog/${x.s}.png`} alt={k === i ? `Cover of our article: ${x.t}` : ""} width={1200} height={630} loading="lazy" className={k === i ? "on" : ""} />)}</span>
          <span className="rt-cap" key={i}><b className={calm ? "" : "k-up"}>{a.t}</b><span>{a.how}</span><u>Read it</u></span>
        </a>
      </div>
      <p className="rt-you"><b>Yours are about your trade.</b> A cooling company’s first one: “How long does a cold room last?”</p>
      <News />
    </Room>
  );
}
function News() {
  return (
    <div className="rn">
      <div className="rn-t"><h3>And each one is a LinkedIn newsletter too.</h3><p>LinkedIn invites your followers to subscribe. Those who do get every edition by email and notification. You press publish, LinkedIn wants a person for that.</p></div>
      <div className="rn-ph"><p><App n="linkedin" s={30} /><span><b>LinkedIn</b>New edition: How long does a cold room last?</span></p><p><App n="gmail" s={30} /><span><b>The Cold Room Letter</b>How long does a cold room last?</span></p></div>
    </div>
  );
}

/* ================================================================== 5. some of who was on the site. An extra. Runs on our own site (D-service-truth section 9). Coverage and countries: rb2b.com/pricing, read 2 January 2027 */
const Extra = ({ children }: { children: React.ReactNode }) => <p className="rx"><b>An extra you can add</b><span>{children}</span></p>;
const SEEN = [
  { who: "Tom Brandt", co: "Kestrel Parts, Ohio", tone: 4, x: 44, y: 52, px: 20, py: 24, say: "Third visit this week. Two minutes on prices.", named: true },
  { who: "Lindqvist Foods", co: "Malmö, Sweden", tone: 5, x: 8, y: 76, px: 30, py: 36, say: "Somebody there read the cold room guide.", named: true },
  { who: "Somebody", co: "No match", tone: 5, x: 69, y: 15, px: 62, py: 74, say: "", named: false },
];
export function Visitors() {
  const { ref, i, calm } = useLoop(4, [2200, 1700, 2600, 5000], { loop: false });
  const known = (k: number) => SEEN[k].named && (calm || i >= k * 2), moved = (k: number) => calm || i >= k * 2 - 1;
  return (
    <Room id="visitors" tone="ink">
      <Head title="See some of who was on your website." sub="Most people look and leave without a word. This puts a name on some of them." />
      <div className="rv-g" ref={ref}>
        <div className="rv-site">
          <p className="rv-bar"><i /><i /><i /><span>larkfield.example</span></p>
          <div className="rv-pg" aria-hidden="true"><b>Cold room down? We pick up at 3 AM.</b><div><p><strong>Prices</strong><span>Call out, $180</span><span>Yearly check, $640</span><span>New cold room, from $9,500</span></p><p><strong>Guide</strong><span>Too warm? Check three things</span><span>Ice on the back wall</span><span>When to replace it</span></p><p><strong>Who we help</strong><span>Kitchens</span><span>Food warehouses</span><span>Florists</span></p></div></div>
          {SEEN.map((s, k) => <span key={k} className={`rv-cur ${known(k) ? "is-known" : ""}`} style={{ transform: `translate(min(${moved(k) ? s.x : s.px}cqw, calc(100cqw - 176px)), ${moved(k) ? s.y : s.py}cqh)` }}><svg viewBox="0 0 24 28" aria-hidden="true"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg><b>{known(k) ? s.who : "Somebody"}</b></span>)}
        </div>
        <div className="rv-feed"><p><App n="slack" s={20} /><b>On your website today</b></p>{SEEN.filter((s) => s.named).map((s, k) => <div key={s.who} className={known(k) ? "in" : ""}><Face name={s.who} tone={s.tone} s={44} /><p><b>{s.who}</b><span>{s.co}</span>{s.say}</p></div>)}<p className="rv-no">And one we couldn’t name. That happens a lot.</p></div>
      </div>
      <Extra>It runs on our own website, and you’d be one of the first clients. The software is called RB2B, you pay them directly. In the US it names some people, often fewer than 1 in 5. Elsewhere it can show the company.</Extra>
      <Ex>The people and companies in the picture are made up.</Ex>
    </Room>
  );
}

/* ================================================================== 6. every lead handled: one thread that grows. An extra. Our own site works like this: scripts/free-build/website-asks.cjs in campaign-master */
export function Handled() {
  const { ref, i, go, calm } = useLoop<HTMLOListElement>(4, [2400, 2600, 2600, 5000], { loop: false });
  const c = (k: number) => `rh-i ${at(k, i, calm)}`;
  return (
    <Room id="handled" tone="paper">
      <div className="rh">
        <div>
          <Head title="Want every lead looked up and answered?" sub="Also the one that comes in while you’re in a meeting." />
          <Extra>We do this with every request on our own website: we look them up, it lands in our Slack, and the first reply waits for Taha’s yes. You’d be one of the first clients to have it.</Extra>
        </div>
        <ol ref={ref} className="rh-t">
          <li className={c(0)}><i>{calm || i > 0 ? <Tick s={16} /> : 1}</i><div><button type="button" className="l" onClick={() => go(0)}>Ines asks, on your website</button><p className="q">We open a second kitchen in May. What do two cold rooms cost?</p></div></li>
          <li className={c(1)}><i>{calm || i > 1 ? <Tick s={16} /> : 2}</i><div><button type="button" className="l" onClick={() => go(1)}>We look her up</button><p className="chips"><span>Hollin Kitchens</span><span>140 people</span><span>40 minutes from you</span></p></div></li>
          <li className={c(2)}><i>{calm || i > 2 ? <Tick s={16} /> : 3}</i><div><button type="button" className="l" onClick={() => go(2)}>You get a message with a reply, ready</button><p className="d">Hi Ines, two rooms by May works if we measure this month. Is Thursday at 8:30 any good?</p><p className="b"><span>Send it</span><span>Change it</span><span>Don’t send</span></p></div></li>
          <li className={c(3)}><i>{calm ? <Tick s={16} /> : 4}</i><div><button type="button" className="l" onClick={() => go(3)}>After your yes, it goes out</button><p className="y"><App n="gcal" s={34} /><span><b>Thursday, 8:30</b>“Works for me. Use the back gate.”</span></p></div></li>
        </ol>
      </div>
      <Ex>Ines and her kitchen are made up.</Ex>
    </Room>
  );
}

/* ================================================================== 7. how we decide: one real client (marketplace ranks read 22 and 27 December 2026, campaign-master, client unnamed) */
const RANK: [number, number][] = [[73, 1], [73, 4], [40, 3], [6, 3], [7, 10]];
const pos = (r: number) => Math.round((Math.min(r, 73) - 1) / 72 * 92), ord = (r: number) => `${r}${r === 1 ? "st" : r === 3 ? "rd" : "th"}`;
export function Decide() {
  return (
    <Room id="decide" className="rd">
      <Head title="We look first. Then we build." />
      <div className="rd-g">
        <div className="rd-rank"><p className="h"><span>Five searches</span><span>1st</span><span>Not in the first 72</span></p>{RANK.map(([from, to], k) => <p key={k} className={to > from ? "down" : ""}><span>{from > 72 ? "nowhere" : ord(from)} to <b>{ord(to)}</b></span><i style={{ "--a": `${pos(from)}cqw`, "--b": `${pos(to)}cqw`, "--l": `${Math.min(pos(from), pos(to))}%`, "--w": `${Math.abs(pos(from) - pos(to))}%` } as React.CSSProperties}><em /><s /><u /></i></p>)}</div>
        <div className="rd-say"><h3>This client didn’t need a new website.</h3><p>Their buyers were already searching on a software marketplace, and didn’t find them. So we rewrote that one page in the buyers’ words.</p><p>Five days later four searches were up, one had slipped and five hadn’t moved. We told them all of it.</p><small>A real client, 22 to 27 December 2026.</small></div>
      </div>
    </Room>
  );
}
