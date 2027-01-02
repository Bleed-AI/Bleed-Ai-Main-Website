"use client";
/* eslint-disable @next/next/no-img-element */
import { App, at, Duo, Ex, Face, Head, Quiet, Room, Tabs, Tick, useLoop, Win, type AppName } from "../kit";

/* ================================================================== 1. AI repeats what others say: four places, one empty line in each */
const AI_APPS: AppName[] = ["chatgpt", "claude", "perplexity", "google"];
export function AiRoom() {
  const { ref, i, go, calm } = useLoop(5, [1700, 2400, 2400, 2400, 4600]);
  const on = (k: number) => calm || i >= k; const c = (k: number) => `ra-p ${at(k, i, calm)}`;
  return (
    <Room id="ai" tone="ink">
      <Head title="AI repeats what others say about you." sub="So we get others to say it. We ask, we chase, and we count who AI names." />
      <div className="ra-ask"><span>{AI_APPS.map((a) => <App key={a} n={a} s={26} />)}</span><p>Who should look after our cold rooms in Columbus?</p></div>
      <div className="ra-row" ref={ref}>
        <button type="button" className={c(0)} onClick={() => go(0)}><span className="ra-h">A “best of” list</span><span className="ra-w"><b>Best cold room companies in Ohio</b><span className="l">1. A rival of yours</span><span className="l">2. Another rival</span><span className={`l new ${on(0) ? "in" : ""}`}>3. Larkfield</span></span><em>Asked Monday. Chased twice. Added.</em></button>
        <button type="button" className={c(1)} onClick={() => go(1)}><span className="ra-h">A review</span><span className="ra-w"><b className="st">★★★★★</b><span className={`q ${on(1) ? "in" : ""}`}>“They came at 2 AM and saved a week of stock.”</span><span className="l">Priya, Norrland Foods</span></span><em>We ask your happy customers for you.</em></button>
        <button type="button" className={c(2)} onClick={() => go(2)}><span className="ra-h">A podcast</span><span className="ra-w"><b>Cold Chain Talk, 41</b><span className={`q ${on(2) ? "in" : ""}`}>Why freezers die in July, with Joy from Larkfield</span><span className={`ra-play ${on(2) ? "in" : ""}`}><i /><u><s /></u>24:10</span></span><em>We find the show and pitch you.</em></button>
        <button type="button" className={`${c(3)} is-real`} onClick={() => go(3)}><span className="ra-h">A marketplace page</span><span className="ra-w"><b>This one is real</b><span className={`ra-n ${on(3) ? "in" : ""}`}>1st</span><span className="l">It wasn’t in the top 72 a week before.</span></span><em>We rewrote a client’s page. One search, December 2026.</em></button>
      </div>
      <p className="ra-more"><Quiet href="/get-recommended-by-ai/">See how getting named by AI works</Quiet></p>
      <Ex>The first three are examples. Nobody can promise that AI names you. We show you the count, good or bad.</Ex>
    </Room>
  );
}

/* ================================================================== 2. articles: a buyer's question, our real article */
const ART = [
  { q: "Which CRM should we get?", s: "how-small-companies-get-recommended-by-chatgpt", t: "Two Words Knocked Pipedrive Out of ChatGPT’s Answer", how: "We asked ChatGPT 100 times" },
  { q: "Should I hire a salesperson or an agency?", s: "sdr-agency-vs-in-house-sdr", t: "SDR Agency vs In-House SDR in 2026", how: "We added up a year of each" },
  { q: "Can AI even read our website?", s: "does-chatgpt-read-your-website", t: "Does ChatGPT Read Your Website?", how: "We knocked on 364 company sites" },
  { q: "How long should my email be?", s: "cold-email-length-microsoft-spam", t: "How Long Should a Cold Email Be?", how: "We sent six lengths to 84 test inboxes" },
  { q: "Apollo or Clay?", s: "apollo-vs-clay", t: "Apollo vs Clay in 2026", how: "We ran the same 147 companies twice" },
  { q: "How many times should I follow up?", s: "how-many-follow-up-emails", t: "How Many Follow-Ups?", how: "We counted our own yeses" },
];
export function Articles() {
  const { ref, i, go, calm } = useLoop(ART.length, 3800, { rest: 0 }); const a = ART[i];
  return (
    <Room id="articles">
      <Head title="A buyer asks. We go and find out." sub="Every article answers one real question with something we counted ourselves. These are ours, and live." />
      <div className="rt-g" ref={ref}>
        <div className="rt-qs" role="group" aria-label="Questions buyers ask">{ART.map((x, k) => <button type="button" key={x.s} aria-pressed={k === i} onClick={() => go(k)}>{x.q}</button>)}</div>
        <a className="rt-art" href={`/blog/${a.s}/`}>
          <span className="rt-im">{ART.map((x, k) => <img key={x.s} src={`/images/blog/${x.s}.png`} alt={k === i ? `Cover of our article: ${x.t}` : ""} width={1200} height={630} loading="lazy" className={k === i ? "on" : ""} />)}</span>
          <span className="rt-cap" key={i}><b className={calm ? "" : "k-up"}>{a.t}</b><span>{a.how}</span><u>Read it</u></span>
        </a>
      </div>
      <News />
    </Room>
  );
}
function News() {
  const { ref, i, calm } = useLoop(4, [2400, 2400, 2200, 4200]);
  return (
    <div className="rn">
      <div className="rn-t"><h3>Each one becomes a LinkedIn newsletter too.</h3><p>LinkedIn invites your followers to subscribe. Then every edition reaches them by email and notification.</p></div>
      <div className="rn-row" ref={ref}>
        <div className={`rn-c ${at(0, i, calm)}`}><p className="rn-l">The article</p><div className="rn-art"><img src="/images/blog/how-many-follow-up-emails.png" alt="" width={1200} height={630} loading="lazy" /><b>How Many Follow-Ups? The Second Email Is Worth Half the First</b><p>Taha Anwar, 23 December 2026</p><a className="pp-link" href="/blog/how-many-follow-up-emails/">Read it on our blog</a></div></div>
        <div className={`rn-c ${calm ? "done" : i === 1 || i === 2 ? "on" : i > 2 ? "done" : "next"}`}><p className="rn-l">The LinkedIn edition</p><div className="rn-ed"><p><App n="linkedin" s={22} /><span><b>Your newsletter</b>Edition 4</span></p><img src="/images/blog/how-many-follow-up-emails.png" alt="" width={1200} height={630} loading="lazy" /><b>The second email is worth half the first</b><em className={calm || i >= 2 ? "in" : ""}>{calm || i > 2 ? "Published" : "Publish"}</em></div><small>A person presses publish. LinkedIn wants it that way.</small></div>
        <div className={`rn-c ${at(3, i, calm)}`}><p className="rn-l">Your subscribers</p><div className="rn-ph"><p className={calm || i > 2 ? "in" : ""}><App n="linkedin" s={26} /><span><b>LinkedIn</b>New edition: The second email is worth half the first</span></p><p className={calm || i > 2 ? "in" : ""}><App n="gmail" s={26} /><span><b>Your newsletter</b>The second email is worth half the first</span></p></div></div>
      </div>
    </div>
  );
}

/* ================================================================== 5. who was on the site: pointers that get a name */
const SEEN = [
  { who: "Tom Brandt", co: "Kestrel Parts, Ohio", tone: 4, x: 44, y: 52, px: 20, py: 24, say: "Third visit this week. Spent two minutes on prices.", us: true },
  { who: "Lindqvist Foods", co: "Malmö, Sweden", tone: 5, x: 8, y: 76, px: 30, py: 36, say: "Somebody there read the cold room guide.", us: false },
  { who: "Priya Raman", co: "Norrland Foods, Ohio", tone: 3, x: 69, y: 15, px: 62, py: 74, say: "First visit, from your LinkedIn post.", us: true },
];
export function Visitors() {
  const { ref, i, calm } = useLoop(5, [2900, 1500, 2700, 1500, 4600]);
  const known = (k: number) => calm || i >= k * 2, moved = (k: number) => calm || i >= k * 2 - 1;
  return (
    <Room id="visitors" tone="ink">
      <Head title="See who was on your website." sub="Most people look and leave. Now you know who to call, and what they looked at." />
      <div className="rv-g" ref={ref}>
        <div className="rv-site">
          <p className="rv-bar"><i /><i /><i /><span>larkfield.example</span></p>
          <div className="rv-pg" aria-hidden="true"><b>Cold room down? We pick up at 3 AM.</b><div><p><strong>Prices</strong><span>Call out, $180</span><span>Yearly check, $640</span><span>New cold room, from $9,500</span></p><p><strong>Guide</strong><span>Too warm? Check three things</span><span>Ice on the back wall</span><span>When to replace it</span></p><p><strong>Who we help</strong><span>Kitchens</span><span>Food warehouses</span><span>Florists</span></p></div></div>
          {SEEN.map((s, k) => <span key={s.who} className={`rv-cur ${known(k) ? "is-known" : ""}`} style={{ transform: `translate(min(${moved(k) ? s.x : s.px}cqw, calc(100cqw - 176px)), ${moved(k) ? s.y : s.py}cqh)` }}><svg viewBox="0 0 24 28" aria-hidden="true"><path d="M3 2l17 12.5-7.6 1.2 4.3 8.2-3.6 1.9-4.2-8.4L3 22.8z" /></svg><b>{known(k) ? s.who : "Somebody"}</b></span>)}
        </div>
        <div className="rv-feed"><p><App n="slack" s={20} /><b># website-visitors</b></p>{SEEN.map((s, k) => <div key={s.who} className={known(k) ? "in" : ""}><Face name={s.who} tone={s.tone} s={40} /><p><b>{s.who}</b><span>{s.co}</span>{s.say}</p></div>)}</div>
      </div>
      <p className="rv-sm">We set this up with software called RB2B, and you pay them directly. In the US it can name the person. Elsewhere it names the company. It never catches everybody. The people here are examples.</p>
    </Room>
  );
}

/* ================================================================== 6. every lead handled: the journey and its detail */
const STEPS = ["They ask", "Looked up", "You’re told", "Answered", "Booked"];
const WHY: [string, string][] = [
  ["Any way in", "Your form, your free app, a visitor who came back three times. They all land in the same place."],
  ["Who is this, really?", "Their company, their size, what changed lately. You don’t call anybody blind."],
  ["Slack, with us in it", "Press send, change a word, or say no. You can do it from the school run."],
  ["Words you approved", "You agree the replies once. Simple ones go out alone, tricky ones wait for you."],
  ["You show up", "The call comes with their question and everything we found."],
];
export function Handled() {
  return (
    <Room id="handled" tone="paper">
      <Head title="Every lead gets looked up and answered." sub="Also the one that comes in while you’re in a meeting." />
      <Duo label="What happens to a lead" steps={STEPS} ms={[3000, 3400, 3400, 3400, 4600]}
        stage={(i, calm) => (
          <div className={`rh ${calm ? "" : "k-up"}`} key={i}>
            {i === 0 && <div className="rh-form"><h3>Ask Larkfield</h3><p><span>Name</span>Ines Carvalho</p><p><span>Work email</span>ines@hollinkitchens.example</p><p className="big"><span>What do you need?</span>We open a second kitchen in May. What do two cold rooms cost?</p><em>Send</em></div>}
            {i === 1 && <div className="rh-up"><div><Face name="Ines Carvalho" tone={2} s={72} /><p><b>Ines Carvalho</b>Plant manager, Hollin Kitchens</p></div><ul><li><Tick />About 140 people</li><li><Tick />Second kitchen, opens in May</li><li><Tick />Hiring 12 cooks right now</li><li><Tick />40 minutes from you</li></ul><p className="rh-fit">A good one. Worth a call today.</p></div>}
            {i === 2 && <div className="rh-sl"><p className="rh-ch"><App n="slack" s={22} /><b># new-leads</b></p><p><b>Ines Carvalho, Hollin Kitchens.</b> Two cold rooms for a kitchen that opens in May. Looks like a good one.</p><blockquote>Hi Ines, two rooms for May is doable if we measure this month. Is Thursday at 8:30 any good? I’d bring prices for both sizes.</blockquote><p className="rh-b"><i>Send it</i><i>Change it</i><i>Don’t send</i></p></div>}
            {i === 3 && <Win app="gmail" title="Re: two cold rooms for May" right="11:06 AM" className="rh-w"><p>Hi Ines,</p><p>Two rooms for May is doable if we measure this month. Is Thursday at 8:30 any good? I’d bring prices for both sizes.</p><p>Joy</p><p className="rh-re"><Face name="Ines Carvalho" tone={2} s={34} /><span>Thursday works. Use the back gate.</span></p></Win>}
            {i === 4 && <div className="rh-cal"><App n="gcal" s={54} /><b>Thursday, 8:30</b><p>Ines Carvalho, Hollin Kitchens</p><span><Tick />Ines said yes</span></div>}
          </div>)}
        side={(i) => <div className="rh-side k-up" key={i}><b>{WHY[i][0]}</b><p>{WHY[i][1]}</p></div>} />
      <Ex>Example. You decide what may go out without you. At the start, nothing does.</Ex>
    </Room>
  );
}

/* ================================================================== 7. how we decide: three situations, two real cases and one sum */
const RANK: [number, number][] = [[73, 1], [73, 4], [40, 3], [6, 3], [7, 10]];
const pos = (r: number) => Math.round((Math.min(r, 73) - 1) / 72 * 92), ord = (r: number) => `${r}${r === 1 ? "st" : r === 3 ? "rd" : "th"}`;
const SIT = ["Buyers search, you’re not there", "Nobody visits yet", "They visit, then leave"];
const DO: { h: string; p: string; real?: string }[] = [
  { h: "We fix the page they already search.", p: "A client had a page on a big software marketplace. It used the company’s words. We rewrote it in the buyers’ words.", real: "Real client, December 2026. Four searches went up, one slipped. We told them both." },
  { h: "We write before we build.", p: "An app nobody sees is a waste. A health software company needed to be found first, so they got one article.", real: "Real client, December 2026. On day 12 Perplexity had dropped the name again. So we keep counting." },
  { h: "We build the app, and leave the blog alone.", p: "500 people already come. If 1 in 100 leaves a name, that’s five a month you don’t have today.", real: "Only a sum. Yours could be lower." },
];
export function Decide() {
  const { ref, i, go } = useLoop(3, 7000, { rest: 0 });
  return (
    <Room id="decide">
      <Head title="We look first. Then we build." sub="Same service, three companies, three different starts." />
      <Tabs label="Your situation" items={SIT} i={i} go={go} />
      <div ref={ref} className="rd"><div className="rd-g" key={i}>
        <div className="rd-pic">
          {i === 0 && <div className="rd-rank"><p className="h"><span>Five searches</span><span>1st</span><span>Not in the top 72</span></p>{RANK.map(([from, to], k) => <p key={k} className={to > from ? "down" : ""}><span>{from > 72 ? "nowhere" : ord(from)} to <b>{ord(to)}</b></span><i style={{ "--a": `${pos(from)}cqw`, "--b": `${pos(to)}cqw`, "--l": `${Math.min(pos(from), pos(to))}%`, "--w": `${Math.abs(pos(from) - pos(to))}%`, "--d": `${k * 130}ms` } as React.CSSProperties}><em /><s /><u /></i></p>)}<p className="f">22 to 27 December 2026, five days after the new words went in</p></div>}
          {i === 1 && <ol className="rd-days"><li><b>Day 0</b><span>It’s live on their own blog, a day after we sent it</span></li><li><b>Day 3</b><span>Perplexity names them, 3 times out of 3</span></li><li><b>Day 12</b><span>0 out of 3. It slipped</span></li></ol>}
          {i === 2 && <div className="rd-dots"><div aria-hidden="true">{Array.from({ length: 500 }, (_, k) => <i key={k} className={[63, 141, 268, 352, 447].includes(k) ? "on" : ""} />)}</div><p><b>5</b> names from 500 visits</p></div>}
        </div>
        <div className="rd-say"><h3>{DO[i].h}</h3><p>{DO[i].p}</p><small>{DO[i].real}</small></div>
      </div></div>
    </Room>
  );
}
