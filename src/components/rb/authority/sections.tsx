"use client";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { App, at, Cross, Duo, Ex, Face, Head, Quiet, Room, Tabs, Tick, useLoop } from "../kit";
import { Clip, Post, Wave, Who } from "./bits";
import { IMG, LAB, TAHA } from "./paths";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
const Out = ({ href, children }: { href: string; children: ReactNode }) => <a className="k-quiet" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
const li = (x: string) => `https://www.linkedin.com/posts/${x}`;
const UPWORK = li("taha-outbound_im-sad-to-say-it-upwork-is-dead-for-my-activity-7541148090423123968-7T66");

/* ================================================================== 1. the talk. His note of 21 December and the post of 22 December, word for word. */
export function Talk() {
  const { ref, i, calm } = useLoop(4, [1700, 2100, 2100, 4600]);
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
        </figure>
      </div>
      <p className="rs-after"><Out href={UPWORK}>Read the whole post</Out></p>
      <div className="rs-four">
        <h3>And one good idea doesn’t stop at a post.</h3>
        <ul>
          <li><a href={li("taha-outbound_we-asked-chatgpt-claude-perplexity-and-activity-7531001351942586369-zkVc")} target="_blank" rel="noopener noreferrer"><span className="rs-t is-post"><Who role="" when="24 November" s={34} /><em>We asked ChatGPT, Claude, Perplexity and Google’s AI the 20 questions a small B2B company asks before hiring an agency. Then we asked again eight days later.</em></span><b>A post</b></a></li>
          <li><span className="rs-t"><Clip src={`${LAB}/wall/same-question-100.mp4`} poster={`${LAB}/wall/same-question-100.webp`} w={432} h={540} label="Our film: I asked ChatGPT the same question 100 times" /></span><b>A film</b></li>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <li><a href="/blog/chatgpt-same-question-different-answers/"><span className="rs-t is-art"><img src="/images/blog/chatgpt-same-question-different-answers.png" alt="" loading="lazy" /><em>Ask ChatGPT Once and You’ve Learned Nothing</em><small>bleedai.com</small></span><b>An article</b></a></li>
          <li><span className="rs-t is-news"><App n="linkedin" s={30} /><small>Your newsletter</small><em>Ask ChatGPT Once and You’ve Learned Nothing</em><i>Publish</i></span><b>A newsletter edition</b><small>You press the button.</small></li>
        </ul>
      </div>
    </Room>
  );
}

/* ================================================================== 2. real posts, moving past */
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
  const [stop, setStop] = useState(false);
  return (
    <Room id="posts" tone="paper" className="rs-posts">
      <div className="rs-phead"><Head title="Posts with something in them." sub="Words, pictures, pages to swipe and films. On your own profile and your company page. These are ours." /><button type="button" className="rs-pause" onClick={() => setStop((s) => !s)}>{stop ? "Let them run" : "Hold still"}</button></div>
      <div className={cx("rs-wall", stop && "is-stop")} tabIndex={0} role="group" aria-label="Posts we published"><div><WallRow /><WallRow copy /></div></div>
    </Room>
  );
}

/* ================================================================== 3. twenty drafts. One real weekend in November, told in Taha's post of 30 November. */
const BACK = [3, 8, 12, 17], FIX = [1, 6, 14, 19];
const TW = ["Twenty written", "Four go back", "Four lines fixed", "Taha reads all 20"];
const TWSIDE: { b: string; q?: string; p: string }[] = [
  { b: "The easy part", p: "AI drafts twenty posts before lunch. That was never the hard bit." },
  { b: "Sent back", p: "Four drafts used words he’d never say out loud." },
  { b: "Cut", q: "One free check that doubled our LinkedIn acceptance rate.", p: "We never measured that." },
  { b: "Then a person", p: "He read every one himself. You do the same with yours." },
];
export function Twenty() {
  return (
    <Room id="careful">
      <Head title="What we throw out matters more." sub="One weekend in November, on our own posts." />
      <Duo label="From twenty drafts to the ones that go out" steps={TW} ms={[2600, 3600, 4600, 4200]}
        stage={(i, calm) => <div className={cx("rs-twenty", `s${i}`, calm && "is-calm")} role="img" aria-label="Twenty drafts. Four were sent back, four more had a line corrected, and Taha read all twenty.">{Array.from({ length: 20 }, (_, k) => <i key={k} className={cx(BACK.includes(k) && "is-back", FIX.includes(k) && "is-fix")} style={{ "--k": k } as CSSProperties}><b>{k + 1}</b>{BACK.includes(k) && <span className="a"><Cross s={22} /></span>}{FIX.includes(k) && (i === 2 || calm) && <span className="b k-pop">1 line</span>}<span className="c"><Tick s={22} /></span></i>)}</div>}
        side={(i) => <div className="rs-side k-up" key={i}><b>{TWSIDE[i].b}</b>{TWSIDE[i].q && <q>{TWSIDE[i].q}</q>}<p>{TWSIDE[i].p}</p>{i === 3 && <Who s={52} role="Reads all of his" />}</div>} />
      <p className="rs-after"><Out href={li("taha-outbound_last-weekend-my-team-wrote-20-linkedin-posts-activity-7533175552203976704-9JNO")}>He told the story himself</Out></p>
    </Room>
  );
}

/* ================================================================== 4. the cinema */
const FILMS = [
  { id: "circle-back", t: "Let’s circle back", d: "Two nice people. Nobody can say no." },
  { id: "just-say-ovens", t: "Just say ovens", d: "She fixes ovens. Why won’t she say it?" },
  { id: "forty-chairs", t: "Forty chairs", d: "She wants to buy. Watch where it goes." },
  { id: "tap-the-song", t: "Knock a song", d: "Why nobody gets your website." },
  { id: "empty-hands", t: "Just ringing again", d: "If people followed up in real life." },
  { id: "sunday-homepage", t: "Sunday, 11 PM", d: "The homepage. Again." },
  { id: "silence-buys", t: "Silence buys", d: "Nobody shows up to the meeting. You pay for it anyway." },
];
export function Films() {
  const [k, setK] = useState(0), [loud, setLoud] = useState(false); const f = FILMS[k]; const box = useRef<HTMLDivElement>(null);
  const pick = (x: number) => { setK(x); setLoud(true); const r = box.current?.getBoundingClientRect(); if (r && (r.top < 0 || r.top > window.innerHeight * 0.5)) box.current?.scrollIntoView({ block: "start", behavior: "smooth" }); };
  return (
    <Room id="films" tone="ink">
      <Head title="Short films. You’re never on camera." sub="About a minute, drawn by us, about the thing your buyers complain about at lunch." />
      <div className="rs-cinema">
        <div className="rs-main" ref={box}>
          {loud ? <video key={f.id} src={f.id === "tap-the-song" ? `${IMG}/tap-the-song-sound.mp4` : `${LAB}/sound/${f.id}.mp4`} poster={`${LAB}/${f.id}.webp`} width={720} height={900} controls autoPlay playsInline aria-label={f.t} />
            : <><Clip key={f.id} src={`${LAB}/${f.id}.mp4`} poster={`${LAB}/${f.id}.webp`} w={864} h={1080} label={`${f.t}. ${f.d}`} /><button type="button" className="rs-play" onClick={() => setLoud(true)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.6 16.2 10 6 16.4z" /></svg>Play with sound</button></>}
        </div>
        <div className="rs-rest">
          <div className="rs-now"><h3>{f.t}</h3><p>{f.d}</p></div>
          <ul>{FILMS.map((x, n) => n !== k && <li key={x.id}><button type="button" onClick={() => pick(n)} aria-label={`Play ${x.t}`}><Clip src={`${LAB}/wall/${x.id}.mp4`} poster={`${LAB}/wall/${x.id}.webp`} w={432} h={540} label={x.t} hold={loud} /><span>{x.t}</span></button></li>)}</ul>
        </div>
      </div>
      <Making />
    </Room>
  );
}
/* One second of our own film "Just say ovens": the line, the voice, the same picture as a drawing, in colour, and moving. */
const MK = [["The line", "You change it until it’s right."], ["The voice", "Yours, if you say yes in writing."], ["The drawing", "Every figure is made for your story."], ["The colour", "Then it gets its light."], ["The film", "With a post to go with it."]];
function Making() {
  const { ref, i, go, calm } = useLoop(5, [3000, 2800, 2800, 2400, 7500]);
  return (
    <div className="rs-making" ref={ref}>
      <div className={cx("rs-frame", `s${i}`)}>
        <div className="a"><p><small>He</small>Oh, nice. Solutions to what?</p><p className="on"><small>She</small>Challenges.</p><p><small>He</small>What kind of challenges?</p></div>
        <div className="b"><q>Challenges.</q><Wave on={i === 1 && !calm} /></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="c" src={`${IMG}/ovens-line.webp`} width={720} height={900} alt="The scene as a line drawing" loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="d" src={`${IMG}/ovens-colour.webp`} width={720} height={900} alt="The same scene in colour" loading="lazy" />
        <div className="e"><Clip src={`${IMG}/ovens-play.mp4`} poster={`${IMG}/ovens-colour.webp`} w={720} h={900} label="The same scene, playing" hold={i !== 4} /></div>
      </div>
      <div><h3 className="rs-h3">One word, all the way to a film.</h3>
        <ol>{MK.map(([a, b], k) => <li key={a} className={at(k, i, calm)}><button type="button" aria-pressed={k === i} onClick={() => go(k)}><i>{k < i || calm ? <Tick s={15} /> : k + 1}</i><span><b>{a}</b>{b}</span></button></li>)}</ol></div>
    </div>
  );
}

/* ================================================================== 5. comments. Three that are public on LinkedIn under Taha's name, word for word. */
const SAID = [
  { tab: "The answer", under: "Under a post about the state of cold email", when: "23 December", t: "It’s two spam filters. Our inbox tests kept coming back around 60 to 80% and we blamed the copy. Then we split them by provider and Google was basically 100, Microsoft was zero. Microsoft just didn’t like long emails. Under 60 words, almost 90% got in." },
  { tab: "The number", under: "Under a ranking of 100 sales tools", when: "29 December", t: "Searching many providers at once goes up a tier for me. We looked for a decision maker at the same 60 companies in three people databases. The best one found 40, all three together got to 47.", back: "40 to 47 on the same list, i’d bump it up too." },
  { tab: "The mistake", under: "Under a post about what good SEOs do", when: "23 December", t: "We had a check that spots which companies use a certain software, right 28 times out of 28. Then someone typed random letters in and it said yes to those too. Now it gets a few made-up names first." },
];
export function Comments() {
  const { ref, i, go, calm } = useLoop(SAID.length, 7200, { rest: 1 }); const c = SAID[i];
  return (
    <Room id="comments" tone="red">
      <div className="rs-com" ref={ref}>
        <div>
          <Head title="Say something useful where buyers read." sub="We find fresh posts your buyers follow, and add what only you know." />
          <ul className="rs-rules"><li><Tick /> A fact from your own work</li><li><Tick /> While the post is still fresh</li><li><Cross /> Never “Great post!”</li></ul>
          <p className="rs-inv"><App n="linkedin" s={26} /><span>We invite your buyers to connect as well. It’s the same LinkedIn service as on the <a href="/outbound/#channels">outbound page</a>.</span></p>
        </div>
        <div>
          <Tabs label="Comments we wrote" items={SAID.map((x) => x.tab)} i={i} go={go} />
          <div className="rs-thread"><div key={i} className={calm ? "" : "k-up"}>
            <p className="rs-under"><App n="linkedin" s={22} />{c.under}</p>
            <div className="rs-cm"><Who when={c.when} s={46} /><p>{c.t}</p></div>
            {c.back && <div className="rs-back"><b>The author wrote back</b><p>“{c.back}”</p></div>}
          </div></div>
        </div>
      </div>
      <Ex>Real comments, one shortened. This runs on Taha’s own profile since 23 December. You’d be one of the first after him.</Ex>
    </Room>
  );
}

/* ================================================================== 6. found when they look you up */
export function Found() {
  const a = useLoop(3, [2200, 1500, 5200]); const b = useLoop<HTMLDivElement>(2, [3400, 5400]); const up = a.calm || a.i > 0;
  return (
    <Room id="found" tone="paper">
      <Head title="Then they look you up." sub="Your profile and your listings say what you do, in the words people search for." />
      <div className="rs-found">
        <div className="rs-rank" ref={a.ref}>
          <div className="rs-rtop"><b key={up ? "b" : "a"} className={cx(up && "up", !a.calm && "k-up")}>{up ? "1st" : "72+"}</b><p>A client’s listing on a software marketplace wasn’t in the first 72. Five days after our rewrite it came first, for one search term.</p></div>
          <div className={cx("rs-bars", up && "up")} aria-hidden="true">{Array.from({ length: 72 }, (_, k) => <i key={k} />)}<u /></div>
          <p className="rs-axis"><span>First</span><span>Place 72</span></p>
        </div>
        <div className="rs-prof" ref={b.ref}>
          <div className="rs-ba" role="group" aria-label="Profile before and after"><button type="button" aria-pressed={b.i === 0} onClick={() => b.go(0)}>Before</button><button type="button" aria-pressed={b.i === 1} onClick={() => b.go(1)}>After</button></div>
          <div className={cx("rs-card", b.i === 1 && "is-after")}>
            <div className="rs-cover">{b.i === 1 && <span className="k-up">6 AM. Or it’s free.</span>}</div><Face name="Priya Raman" s={92} tone={4} />
            <h3>Priya Raman</h3>
            <div className="rs-lines">{(b.calm || b.i === 0) && <p className={b.calm && b.i === 1 ? "was" : "k-up"}>CEO | Entrepreneur | Passionate about food, people and innovation</p>}{b.i === 1 && <p className="k-up is-new">I get chilled food to factory kitchens before 6 AM. Ohio and Michigan.</p>}</div>
          </div>
        </div>
      </div>
      <Ex>The listing is real, 22 to 27 December 2026. Most terms we worked on went up or held, one slipped from 7th to 10th. The profile is an example.</Ex>
    </Room>
  );
}

/* ================================================================== 7. the market study. Our own count: 400 answers, the most named agency in 65 of them. */
const USE = [
  { n: "A post", t: "347 different agencies got recommended. The most any single one showed up was 14 times out of 80.", s: "From our post of 21 November", app: "linkedin" as const },
  { n: "An article", t: "Who Does AI Name? We Asked ChatGPT and Three Others Which Agency to Hire, 400 Times", s: "On our blog", app: "google" as const, href: "/blog/ai-search-citation-study-2026/" },
  { n: "An email", t: "We asked four AIs who to hire for what you do. Want to see who they named?", s: "Example", app: "gmail" as const },
  { n: "Something to quote", t: "People who write about your market need numbers. Yours come with your name on them.", s: "For other websites, and for AI", app: "chatgpt" as const },
];
export function Study() {
  const { ref, i, go, calm } = useLoop(5, [3000, 2600, 2800, 2600, 4200], { rest: 0 });
  return (
    <Room id="study">
      <Head title="Put your name on a number." sub="We count something your market argues about. Whoever uses that number has to say your name." />
      <div className="rs-study" ref={ref}>
        <div className="rs-count">
          <p className="rs-q">We asked AI which agency to hire, 400 times.</p>
          <div className="rs-dots" role="img" aria-label="400 answers, 65 of them in red">{Array.from({ length: 400 }, (_, k) => <i key={k} className={k < 65 ? "on" : ""} style={k < 65 ? { "--k": k } as CSSProperties : undefined} />)}</div>
          <p className="rs-res"><b>65</b><span>answers named the favourite. Nobody else came closer.</span></p>
        </div>
        <ul className="rs-uses">{USE.map((u, k) => <li key={u.n} className={cx(!calm && i === k + 1 && "on")}><button type="button" onClick={() => go(k + 1)}><App n={u.app} s={28} /><span><b>{u.n}</b><em>{u.t}</em><small>{u.s}</small></span></button>{u.href && <a className="k-quiet" href={u.href}>Read it</a>}</li>)}</ul>
      </div>
      <Ex>Our own study, 3 November to 7 December 2026: 20 questions, ChatGPT, Claude, Perplexity and Google, five times each.</Ex>
    </Room>
  );
}

/* ================================================================== 8. how we decide */
const SAW = [
  { a: "24%", b: "11%", la: "posted lately", lb: "didn’t", saw: "said yes to our invitation", did: "We invite people who post.", src: "1,376 invitations from Taha’s profile, autumn 2026" },
  { a: "60", b: "12", la: "fresh posts", lb: "older than 8 hours", saw: "people saw a comment of ours", did: "We comment while it’s fresh.", src: "The middle one of 21 comments, a small count" },
  { a: "738", b: "256", la: "the film about Phil", lb: "our usual post", saw: "views after three days", did: "Phil gets another film.", src: "One film proves little. That’s why we make the second." },
];
export function Decide() {
  return (
    <Room id="decide" tone="ink">
      <Head title="We count. Then we change the plan." sub="Three times our own LinkedIn told us what to do next." />
      <ul className="rs-decide">{SAW.map((x) => <li key={x.a}><div className="rs-vs"><p><b>{x.a}</b><span>{x.la}</span></p><p><b>{x.b}</b><span>{x.lb}</span></p></div><p className="rs-saw">{x.saw}</p><div className="rs-did"><h3>{x.did}</h3><small>{x.src}</small></div></li>)}</ul>
      <p className="rs-after"><Out href={TAHA}>See it running on Taha’s profile</Out></p>
    </Room>
  );
}
