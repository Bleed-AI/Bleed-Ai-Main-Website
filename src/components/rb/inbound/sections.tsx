"use client";
/* eslint-disable @next/next/no-img-element */
import { Ages } from "./big";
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
  { q: "A salesperson or an agency?", s: "sdr-agency-vs-in-house-sdr", how: "We added up a year of each" },
  { q: "Can ChatGPT read our website?", s: "does-chatgpt-read-your-website", how: "We knocked on 364 company sites" },
  { q: "How often should I follow up?", s: "how-many-follow-up-emails", how: "We counted our own yeses" },
  { q: "Which software should we get?", s: "how-small-companies-get-recommended-by-chatgpt", how: "We asked ChatGPT 100 times" },
];
export function Articles() {
  return (
    <Room id="articles">
      <Head title="A buyer asks. We go and find out." sub="One real question, something nobody had counted, and a plain answer. This one is for a cooling company." />
      <div className="rt-ex">
        <article className="rt-page">
          <p className="rl-bar" aria-hidden="true"><i /><i /><i /><span>larkfield.example/how-long-does-a-cold-room-last</span></p>
          <div>
            <p className="h">How long does a cold room last?</p>
            <p className="by"><Face name="Joy Ferris" tone={4} s={34} />Joy Ferris, Larkfield<span>6 minutes</span></p>
            <p className="lead"><b>About 15 years.</b> After year ten it gets expensive, and it’s nearly always the door, not the machine.</p>
            <p>We went through 212 cold rooms we’ve repaired since 2019 and wrote down how old each one was.</p>
            <figure><figcaption>Needed a big repair, out of 100</figcaption><Ages /><small>Age of the cold room, in years</small></figure>
            <p className="next"><b>Yours is over ten?</b> Shut the door on a sheet of paper. If you can pull it out, call us before summer.</p>
          </div>
        </article>
        <div className="rt-li">
          <p className="rt-k">The same piece, as your LinkedIn newsletter</p>
          <div className="rt-ed"><p><App n="linkedin" s={30} /><span><b>The Cold Room Letter</b>by Larkfield, edition 4</span></p><div><b>31</b><span>of 100 cold rooms need a big repair after year ten</span></div><p className="t">How long does a cold room last?</p></div>
          <p className="rt-mail"><App n="gmail" s={30} /><span><b>The Cold Room Letter</b>How long does a cold room last?</span></p>
          <p className="rt-n">LinkedIn invites your followers to subscribe. Those who do get every edition by email and notification. You press publish, LinkedIn wants a person for that.</p>
          <div className="rt-own"><p><b>Four of our own,</b> live on our blog</p><ul>{ART.map((x) => <li key={x.s}><a href={`/blog/${x.s}/`}><img src={`/images/blog/${x.s}.png`} alt="" width={1200} height={630} loading="lazy" /><b>{x.q}</b><span>{x.how}</span></a></li>)}</ul></div>
        </div>
      </div>
      <Ex>Larkfield, its article and its numbers are made up. Ours are real.</Ex>
    </Room>
  );
}

/* ================================================================== 5. some of who was on the site. An extra. Runs on our own site (D-service-truth section 9). Coverage and countries: rb2b.com/pricing, read 2 January 2027 */
const Extra = ({ children }: { children: React.ReactNode }) => <p className="rx"><b>An extra you can add</b><span>{children}</span></p>;
const SEEN = [
  { who: "Tom Brandt", x: 30, y: 47, px: 20, py: 22, named: true },
  { who: "Lindqvist Foods, Sweden", x: 6, y: 78, px: 40, py: 60, named: true },
  { who: "Somebody", x: 56, y: 27, px: 70, py: 70, named: false },
];
export function Visitors() {
  const { ref, i, calm } = useLoop(5, [2200, 2400, 2600, 2800, 5000], { loop: false });
  const c = (k: number) => `rv-b ${at(k, i, calm)}`, mark = (k: number) => (calm || i > k ? <Tick s={16} /> : k + 1);
  return (
    <Room id="visitors" tone="ink">
      <Head title="They looked and left. Now you can write to them." sub="Some of your visitors get a name. Then we go and start the conversation, in words you approved." />
      <div className="rv-g" ref={ref}>
        <div className="rv-site">
          <p className="rv-bar"><i /><i /><i /><span>larkfield.example</span></p>
          <div className="rv-pg" aria-hidden="true"><b>Cold room down? We pick up at 3 AM.</b><div><p className="hot"><strong>Prices</strong><span>Call out, $180</span><span>Yearly check, $640</span><span>New cold room, from $9,500</span></p><p><strong>Guide</strong><span>Too warm? Check three things</span><span>Ice on the back wall</span><span>When to replace it</span></p><p><strong>Who we help</strong><span>Kitchens</span><span>Food warehouses</span><span>Florists</span></p></div></div>
          {SEEN.map((s, k) => { const on = calm || i > 0; return <span key={k} className={`rv-cur ${s.named && on ? "is-known" : ""}`} style={{ transform: `translate(min(${on ? s.x : s.px}cqw, calc(100cqw - 176px)), ${on ? s.y : s.py}cqh)` }}><svg viewBox="0 0 24 28" aria-hidden="true"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg><b>{s.named && on ? s.who : "Somebody"}</b></span>; })}
        </div>
        <ol className="rv-flow">
          <li className={c(0)}><i>{mark(0)}</i><p><b>Somebody looks at your prices</b>for the third time this week</p></li>
          <li className={c(1)}><i>{mark(1)}</i><p><b>It’s Tom Brandt, Kestrel Parts</b>That’s the part most websites never find out</p></li>
          <li className={c(2)}><i>{mark(2)}</i><p><b>We find his email and LinkedIn</b><span className="two"><span><App n="gmail" s={18} />checked</span><span><App n="linkedin" s={18} />found</span></span></p></li>
          <li className={c(3)}><i>{mark(3)}</i><p><b>A message you approved goes out</b><q>Hi Tom, most parts warehouses book their cold room check before May. Want the one page version?</q></p></li>
          <li className={`${c(4)} is-end`}><i><App n="gcal" s={24} /></i><p><b>Tuesday, 10:00. Booked.</b>You show up and know what he looked at</p></li>
        </ol>
      </div>
      <Extra>New. Naming visitors already runs on our own website. The software is called RB2B, and you pay them directly. In the US it names some people, often fewer than 1 in 5. Elsewhere it can show the company.</Extra>
      <Ex>The people and companies in the picture are made up.</Ex>
    </Room>
  );
}

/* ================================================================== 6. the quiet lead and the plan the client approved. An extra. Our own requests work like this: scripts/free-build/website-asks.cjs in campaign-master */
export function Handled() {
  const { ref, i, go, calm } = useLoop<HTMLOListElement>(5, [2600, 2600, 2600, 2600, 5000], { loop: false });
  const c = (k: number) => `rh-i ${at(k, i, calm)}`, mark = (k: number) => (calm || i > k ? <Tick s={16} /> : k + 1);
  return (
    <Room id="handled" tone="paper">
      <div className="rh">
        <div>
          <Head title="Even the quiet ones get a next step." sub="Most people look, like it, and say nothing. You approve one plan, and everybody like Ines gets it." />
          <p className="rh-ok"><Tick s={22} /><span><b>Your plan, approved once</b>Email today. LinkedIn on day 2. Something useful on day 5. Then we leave her alone.</span></p>
          <Extra>New. Every request on our own website is looked up and lands in our Slack, and the first reply waits for Taha’s yes.</Extra>
        </div>
        <ol ref={ref} className="rh-t">
          <li className={c(0)}><i>{mark(0)}</i><div><button type="button" className="l" onClick={() => go(0)}>Ines Carvalho, Hollin Kitchens</button><p className="chips"><span>Read an article</span><span>Used your app</span><span>Asked nothing</span></p></div></li>
          <li className={c(1)}><i>{mark(1)}</i><div><button type="button" className="l" onClick={() => go(1)}><App n="gmail" s={18} />Today</button><p className="q">Hi Ines, your app result said 3 of 6 signs. The door seal is the one to look at first. Here’s how.</p></div></li>
          <li className={c(2)}><i>{mark(2)}</i><div><button type="button" className="l" onClick={() => go(2)}><App n="linkedin" s={18} />Day 2</button><p className="q">Good to connect, Ines. Two kitchens, that’s a lot of fridges.</p></div></li>
          <li className={c(3)}><i>{mark(3)}</i><div><button type="button" className="l" onClick={() => go(3)}><App n="gmail" s={18} />Day 5</button><p className="q">I made you a one page check list for the second kitchen. No need to answer.</p></div></li>
          <li className={`${c(4)} is-end`}><i><App n="gcal" s={24} /></i><div><button type="button" className="l" onClick={() => go(4)}>She answers</button><p className="q">“This is useful. Can you come by on Thursday?”</p></div></li>
        </ol>
      </div>
      <Ex>Ines and her kitchens are made up.</Ex>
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
