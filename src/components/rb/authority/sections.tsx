"use client";
import { useState, type ReactNode } from "react";
import { App, Ex, Face, Head, Quiet, Room, Tabs, Tick, useLoop } from "../kit";
import { START } from "../offers";
import { Clip, Post, Truck, Who } from "./bits";
import { LAB, IMG, TAHA } from "./paths";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
const Out = ({ href, children }: { href: string; children: ReactNode }) => <a className="k-quiet" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
const li = (x: string) => `https://www.linkedin.com/posts/${x}`;
const UPWORK = li("taha-outbound_im-sad-to-say-it-upwork-is-dead-for-my-activity-7541148090423123968-7T66");

/* ================================================================== 1. the talk, and the yes. His note of 21 December and the post of 22 December, word for word. */
export function Talk() {
  const { ref, i, calm } = useLoop(4, [1700, 2100, 2100, 4600], { loop: false });
  const M = ({ n, children }: { n: number; children: ReactNode }) => <mark className={cx((calm || i >= n) && "on", !calm && i === n && "now")}>{children}</mark>;
  const L = ({ n, children }: { n: number; children: ReactNode }) => <p className={cx("rs-line", (calm || i >= n) && "on", !calm && i === n && "now")}>{children}</p>;
  return (
    <Room id="talk">
      <Head title={<>You talk for 30 minutes.<br />We write.</>} sub="We keep what only you could say, and take out everything you wouldn’t say out loud." />
      <div ref={ref} className="rs-talk">
        <figure className="rs-said"><figcaption>What Taha sent us on 21 December</figcaption>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div><img src="/images/taha-headshot.jpg" width={52} height={52} alt="" loading="lazy" /><blockquote><M n={1}>I’m very Sad to say that Upwork is Now Dead for my company</M> even though <M n={2}>we made a lot of Money From it</M> and have <M n={3}>100% Success scores</M>….</blockquote></div>
        </figure>
        <svg className="rs-arrow" viewBox="0 0 60 24" aria-hidden="true"><path d="M2 12h54M46 3l10 9-10 9" /></svg>
        <figure className="rs-made"><figcaption>What went out on 22 December</figcaption>
          <Post when="22 December" img="upwork" h={322}><L n={1}>I’m sad to say it: Upwork is dead for my company.</L><L n={2}>It made us $400K+.</L><L n={3}>We still hold a 100% Job Success score there.</L></Post>
          <Out href={UPWORK}>Read the whole post</Out>
        </figure>
      </div>
      <Yes />
    </Room>
  );
}
/* The founder is made up. The visitor can press all three. */
function Yes() {
  const { ref, i, go } = useLoop(4, [2600, 3200, 3400, 4000], { loop: false }); const [gone, setGone] = useState(false);
  const fixed = i > 1, press = (x: number, g = false) => { setGone(g); go(x); };
  return (
    <div className="rs-yes" ref={ref}>
      <div><h3>Nothing goes out before you say yes.</h3><p>Posts, comments, film scripts. They wait in your app until you’ve looked. No answer means no.</p></div>
      <div className="rs-app">
        <p className="rs-abar"><b>Priya’s next post</b><span>{gone ? "Thrown away" : i === 3 ? "Goes out Tuesday" : i === 1 ? "With us" : "Waiting for your yes"}</span></p>
        <p className={cx("rs-draft", gone && "is-gone")}>Everyone asks me for a {fixed ? <ins>discount.</ins> : <span className={i === 1 ? "is-hot" : ""}>better price.</span>} Nobody asks what happens when the truck is late.</p>
        <p className="rs-note">{gone ? "Then it’s gone. You don’t have to explain." : i === 0 ? "Go on, press one." : i === 1 ? <><b>You:</b> “Better price”? Nobody talks like that. They say discount.</> : i === 2 ? <><b>We:</b> Fixed. Like this?</> : "You said yes, so we post it."}</p>
        <div className="rs-press"><button type="button" aria-pressed={!gone && i === 3} onClick={() => press(3)}><Tick s={17} /> Yes, post it</button><button type="button" aria-pressed={!gone && (i === 1 || i === 2)} onClick={() => press(i === 1 ? 2 : 1)}>Change it</button><button type="button" aria-pressed={gone} onClick={() => press(0, true)}>No</button></div>
      </div>
      <Ex>Example. Priya and her company are made up.</Ex>
    </div>
  );
}

/* ================================================================== 2. range: the same talk, three very different people. All made up, and it says so. */
export function Three() {
  return (
    <Room id="range" tone="paper">
      <Head title="Same talk. Three very different founders." sub="We asked all three: what did a customer teach you lately? You choose how serious you want to sound." />
      <div className="rs-three" tabIndex={0} role="group" aria-label="Three example posts">
        <article><p className="rs-how">Serious, no picture</p><blockquote><small>In the talk</small>“They wanted it shorter. So I cut eleven pages, and, well, nobody missed them.”</blockquote>
          <Post acts={false} who={<Who name="Astrid Lindholt" role="Advisor to boards, Copenhagen" face={<Face name="Astrid Lindholt" s={42} tone={0} />} />}><p>A board asked me to make their strategy shorter.</p><p>I took out eleven pages. At the next meeting nobody asked where they had gone.</p><p>Since then I start every strategy with one question: which page would you miss?</p></Post></article>
        <article><p className="rs-how">Straight from the yard</p><blockquote><small>In the talk</small>“Gate’s shut, 4:40 in the morning, and my guy just sits there. I sent them the photo.”</blockquote>
          <Post acts={false} who={<Who name="Ray Dufresne" role="Runs 14 trucks, Toledo" face={<Face name="Ray Dufresne" s={42} tone={1} />} />} media={<Truck />}><p>4:40 AM. Gate closed. My driver waited two hours and twenty minutes.</p><p>The first time, we don’t charge for waiting. The second time, you get a photo of your gate.</p></Post></article>
        <article><p className="rs-how">Short, with one big number</p><blockquote><small>In the talk</small>“We killed the thing everybody asked for. Three people noticed. Three!”</blockquote>
          <Post acts={false} who={<Who name="Anika Rao" role="Makes software for clinics, Leeds" face={<Face name="Anika Rao" s={42} tone={3} />} />} media={<div className="rs-slide"><b>3</b><span>people noticed</span></div>}><p>We removed our most requested feature.</p><p>Asking for something and using it are two different hobbies.</p></Post></article>
      </div>
      <Ex>Examples. The three founders, their companies and their posts are made up.</Ex>
    </Room>
  );
}

/* ================================================================== 3. what we throw out. Three real lines and the reasons, from Taha's post of 30 November. */
const CUT: { q: string; v: string; why: string }[] = [
  { q: "One free check that doubled our LinkedIn acceptance rate.", v: "Cut", why: "We never measured that." },
  { q: "The lists got smaller. The replies didn’t.", v: "Cut", why: "It sounds great. Nobody had counted the replies." },
  { q: "Someone on my team asked it a question in Roman Urdu last week.", v: "Rewritten", why: "It was one of our own tests, and it wasn’t last week." },
];
export function Drafts() {
  const { ref, i, calm } = useLoop(4, [1400, 2600, 2600, 2600], { loop: false });
  return (
    <Room id="careful">
      <Head title={<>Twenty drafts. We threw out<br />what you’d never say.</>} sub="One weekend in November, on our own posts. AI does most of the drafting. Then every line has to earn its place." />
      <div ref={ref} className="rs-cut">
        <ol>{CUT.map((c, k) => <li key={c.q} className={cx((calm || i > k) && "on")}><q><span>{c.q}</span></q><p><b>{c.v}</b>{c.why}</p></li>)}</ol>
        <div className="rs-after20"><p>Four drafts went back whole: they used words he’d never say out loud. Four more had a line fixed. Then Taha read all twenty himself.</p><Out href={li("taha-outbound_last-weekend-my-team-wrote-20-linkedin-posts-activity-7533175552203976704-9JNO")}>He told the story himself</Out></div>
      </div>
    </Room>
  );
}

/* ================================================================== 4. real posts, moving past */
const WALL: { t: string; when: string; img?: string; h?: number; page?: boolean; film?: string; more?: string; href: string }[] = [
  { t: "Your cold email is probably too long for Outlook.", when: "2 November", img: "length", href: li("taha-outbound_your-cold-email-is-probably-too-long-for-activity-7523029411617583106-JMbo") },
  { t: "On Wednesday I switched off the reply system we’d run for months.", when: "14 December", img: "penn", href: li("taha-outbound_on-wednesday-i-switched-off-the-reply-system-activity-7538241436333518848-cCBF") },
  { t: "Every client we work with today came in through a cold email we sent.", more: "It’s the service we sell, so we try it on our own company first.", when: "23 December", page: true, href: li("bleedai_im-sad-to-say-it-upwork-is-dead-for-my-activity-7541488430568861698-6kWz") },
  { t: "Phil sends Nadia a proposal in March. She doesn’t want it, but he’s so nice.", when: "28 December", film: "circle-back", href: li("taha-outbound_phil-sends-nadia-a-proposal-in-march-she-activity-7543375384709566464-Cjhp") },
  { t: "68 emails sat unsent this month because one sentence in them was only mostly true.", when: "25 December", img: "held", href: li("taha-outbound_68-emails-sat-unsent-this-month-because-one-activity-7542235254426779648-Vgkr") },
  { t: "I cut most of the questions from my first sales call this month.", more: "What do you sell? Who buys it? Who are your competitors? Their website already answers all three. If I ask them on a call, they know I didn’t look.", when: "31 December", href: li("taha-outbound_i-cut-most-of-the-questions-from-my-first-activity-7544409559176720384-4cBl") },
  { t: "ChatGPT’s search pulled up one company’s articles while answering buyers. Then it named other companies.", when: "23 December", img: "pt-board", href: li("taha-outbound_chatgpts-search-pulled-up-one-companys-activity-7541510482340528128-nfyW") },
  { t: "How long should you wait before you judge a cold email campaign?", more: "About two weeks after the first email goes out. We sorted 599 interested replies: 53% wrote back within a day, 86% within a week, 94% within two weeks.", when: "30 December", page: true, href: li("bleedai_how-long-should-you-wait-before-you-judge-activity-7544024546249424896-c7NZ") },
  { t: "Knock a song on your desk and ask somebody which one it is. They won’t get it.", when: "30 December", film: "tap-the-song", href: li("taha-outbound_knock-a-song-on-your-desk-and-ask-somebody-activity-7544100164093833216-lOe0") },
  { t: "We asked ChatGPT who to hire. We weren’t on the list.", when: "4 November", img: "not-on-list", href: li("taha-outbound_we-asked-chatgpt-who-to-hire-activity-7523753821756420096-P91F") },
];
const WallRow = ({ copy }: { copy?: boolean }) => <ul aria-hidden={copy || undefined}>{WALL.map((p) => <li key={p.href}><a href={p.href} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined}><Post who={<Who role="Founder" when={p.when} page={p.page} />} img={p.img} h={p.h} className={p.img || p.film ? "" : "is-words"} media={p.film && <Clip src={`${LAB}/wall/${p.film}.mp4`} poster={`${LAB}/wall/${p.film}.webp`} w={432} h={540} label={p.t} />}><p>{p.t}</p>{p.more && <p className="rs-more">{p.more}</p>}</Post></a></li>)}</ul>;
export function Posts() {
  return (
    <Room id="posts" tone="paper" className="rs-posts">
      <Head title="These are real. They’re ours." sub="Words, pictures, pages to swipe and films, on Taha’s own profile and on our company page. Press one to read it on LinkedIn." />
      <div className="rs-wall" tabIndex={0} role="group" aria-label="Posts we published"><div><WallRow /><WallRow copy /></div></div>
    </Room>
  );
}

/* ================================================================== 5. the cinema. Two looks beside each other, both ours. The one large room of the page. */
const FILMS = [
  { id: "circle-back", t: "Let’s circle back", d: "Two nice people. Nobody can say no." },
  { id: "just-say-ovens", t: "Just say ovens", d: "She fixes ovens. Why won’t she say it?" },
  { id: "forty-chairs", t: "Forty chairs", d: "She wants to buy. Watch where it goes." },
  { id: "empty-hands", t: "Just ringing again", d: "If people followed up in real life." },
  { id: "sunday-homepage", t: "Sunday, 11 PM", d: "The homepage. Again." },
];
const QUIET = [
  { id: "silence-buys", t: "Silence buys", d: "Nobody shows up to the meeting. You pay for it anyway." },
  { id: "tap-the-song", t: "Knock a song", d: "Why nobody gets your website." },
  { id: "same-question-100", t: "A hundred times", d: "One question to ChatGPT. 33 different agencies came back." },
];
type F = (typeof FILMS)[number];
const sound = (id: string) => (id === "tap-the-song" || id === "same-question-100" ? `${IMG}/${id}-sound.mp4` : `${LAB}/sound/${id}.mp4`);
/** The large still; the hundred answers only have the small one. */
const still = (id: string) => (id === "same-question-100" ? `${LAB}/wall/${id}.webp` : `${LAB}/${id}.webp`);
function Screen({ look, line, set, loud, setLoud }: { look: string; line: string; set: F[]; loud: string; setLoud: (x: string) => void }) {
  const [k, setK] = useState(0), f = set[k], on = loud === look;
  return (
    <div className="rs-screen">
      <h3>{look}</h3><p>{line}</p>
      <div className="rs-main">
        {on ? <video key={f.id} src={sound(f.id)} poster={still(f.id)} width={720} height={900} controls autoPlay playsInline aria-label={f.t} />
          : <><Clip key={f.id} src={f.id === "same-question-100" ? `${LAB}/wall/${f.id}.mp4` : `${LAB}/${f.id}.mp4`} poster={still(f.id)} w={864} h={1080} label={`${f.t}. ${f.d}`} hold={!!loud} /><button type="button" className="rs-play" onClick={() => setLoud(look)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.6 16.2 10 6 16.4z" /></svg>Play with sound</button></>}
      </div>
      <p className="rs-ft"><b>{f.t}</b>{f.d}</p>
      <ul>{set.map((x, n) => n !== k && <li key={x.id}><button type="button" onClick={() => { setK(n); setLoud(look); }} aria-label={`Play ${x.t}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${LAB}/wall/${x.id}.webp`} width={432} height={540} alt="" loading="lazy" /><span>{x.t}</span></button></li>)}</ul>
    </div>
  );
}
export function Films() {
  const [loud, setLoud] = useState("");
  return (
    <Room id="films" tone="ink" className="rs-films">
      <Head title="You’re never on camera." sub="We draw short films for you, about a minute each. You pick the look, and you say yes to the script before we draw." />
      <div className="rs-cinema">
        <Screen look="With characters" line="For something everybody has lived through." set={FILMS} loud={loud} setLoud={setLoud} />
        <Screen look="Only paper and words" line="For when nobody should be grinning." set={QUIET} loud={loud} setLoud={setLoud} />
      </div>
      <p className="rs-after"><Quiet href={START.authority.href}>Start with one film, free</Quiet></p>
    </Room>
  );
}

/* ================================================================== 6. comments. Three that are public on LinkedIn under Taha's name. Read back from his own comment list on 2 January 2027, word for word,
   the author's answer too. */
const SAID = [
  { tab: "The answer", under: "Under a post about the state of cold email", when: "23 December", t: "It’s two spam filters. Our inbox tests kept coming back around 60 to 80% and we blamed the copy. Then we split them by provider and Google was basically 100, Microsoft was zero. Microsoft just didn’t like long emails. Under 60 words, almost 90% got in." },
  { tab: "The number", under: "Under a ranking of 100 sales tools", when: "29 December", t: "Searching many providers at once goes up a tier for me. We looked for a decision maker at the same 60 companies in three people databases. The best one found 40, all three together got to 47.", back: "40 to 47 on the same list, i’d bump it up too." },
  { tab: "The mistake", under: "Under a post about what good SEOs do", when: "23 December", t: "We had a check that spots which companies use a certain software, right 28 times out of 28. Then someone typed random letters in and it said yes to those too. Now it gets a few made-up names first." },
];
export function Comments() {
  const { ref, i, go, calm } = useLoop(SAID.length, [13500, 12000, 12000], { rest: 1, loop: false }); const c = SAID[i];
  return (
    <Room id="comments" tone="red">
      <div className="rs-com" ref={ref}>
        <div>
          <Head title="Useful comments, where your buyers read." sub="Never “Great post!” Always something from your own work." />
          <ol className="rs-rules"><li><i>1</i><span>We find a new post your buyers are reading.</span></li><li><i>2</i><span>We write a comment from what you told us.</span></li><li><i>3</i><span>You say yes the same day, and it goes up. <b>No answer from you? Then it isn’t posted.</b></span></li></ol>
        </div>
        <div>
          <Tabs label="Comments of ours" items={SAID.map((x) => x.tab)} i={i} go={go} />
          <div className="rs-thread"><div key={i} className={calm ? "" : "k-up"}>
            <p className="rs-under"><App n="linkedin" s={22} />{c.under}</p>
            <div className="rs-cm"><Who when={c.when} s={46} /><p>{c.t}</p></div>
            {c.back && <div className="rs-back"><b>The author wrote back</b><p>“{c.back}”</p></div>}
          </div></div>
        </div>
      </div>
      <div className="rs-inv"><p><b>This one is new.</b> It runs on Taha’s own profile since 23 December. You’d be one of the first after him. The three here are real, one is shortened.</p><p><b>We also invite your buyers to connect.</b> First the ones who post: 24% of them said yes to Taha, 11% of the others. It’s the LinkedIn part of <a href="/outbound/#channels">outbound</a>.</p></div>
    </Room>
  );
}

/* ================================================================== 7. they look you up: the page they find, and the study they read. 1st: client note of 28 December, unnamed. 65 of 400: our blog study, corrected count. */
export function Found() {
  const a = useLoop(2, [2400, 4000], { loop: false }); const up = a.calm || a.i > 0;
  return (
    <Room id="found" tone="paper">
      <Head title="Then they look you up." sub="So we rewrite the pages they land on, and give them something only you have counted." />
      <div className="rs-found">
        <div className="rs-rank" ref={a.ref}>
          <h3>Your profile and your listings</h3>
          <b key={up ? "b" : "a"} className={cx("rs-big", up && "up", !a.calm && "k-up")}>{up ? "1st" : "72+"}</b>
          <p>First for one search on a software marketplace. Five days earlier this client’s page wasn’t in the first 72.</p>
          <div className={cx("rs-bars", up && "up")} aria-hidden="true">{Array.from({ length: 72 }, (_, k) => <i key={k} />)}<u /></div>
          <p className="rs-axis"><span>First</span><span>Place 72</span></p>
        </div>
        <div className="rs-count" id="study">
          <h3>A small market study with your name on it</h3>
          <div className="rs-dots" role="img" aria-label="400 answers, 65 of them in red">{Array.from({ length: 400 }, (_, k) => <i key={k} className={k < 65 ? "on" : ""} />)}</div>
          <p>Ours: we asked AI which agency to hire, 400 times. The most named one was in <b>65</b> answers.</p>
          <p className="rs-gives">One count like this gives you posts, an article and a number that people quote with your name beside it.</p>
          <a className="k-quiet" href="/blog/ai-search-citation-study-2026/">Read ours</a>
        </div>
      </div>
      <Ex>Listing: real, 22 to 27 December 2026. Most searches we worked on went up or held, one slipped from 7th to 10th. Study: 20 questions, four AI assistants, five times each. For a client you’d be one of the first.</Ex>
    </Room>
  );
}
