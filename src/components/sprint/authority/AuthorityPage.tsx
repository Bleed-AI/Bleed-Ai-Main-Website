import { Btn, Faq, TornEdge } from "@/components/paper/Pieces";
import TwoFeeds from "./TwoFeeds";
import YourWords from "./YourWords";
import Films from "./Films";
import FiveUses from "./FiveUses";
import Month from "./Month";
import Hours from "./Hours";
import AskBox, { ASK_HREF } from "./AskBox";
import { FAQS } from "./faqs";
import "./authority.css";

/**
 * Authority and branding, sprint of 30 December 2026. Order, words and proof: campaign-master
 * clients/bleedai/strategy/sprint-2027-01/pages/authority.md. The look borrows from our own paper films on purpose.
 */
const Head = ({ title, sub, id }: { title: React.ReactNode; sub?: React.ReactNode; id?: string }) => (
  <div className="sa-head"><h2 id={id} className="pp-h2">{title}</h2>{sub && <p className="pp-sub">{sub}</p>}</div>
);

const MONTHS = [
  { n: "1", h: "Getting your voice right", we: "First interview. Your subjects and the words you never use, written down. First posts, first film script.", you: "Be hard on the first drafts.", then: "This is the month you'll change the most." },
  { n: "2", h: "Full pace, both pages", we: "Posts every week, films coming out, the next batch always waiting for you.", you: "15 minutes a week.", then: "We can see which subjects people answer." },
  { n: "3", h: "More of what got answered", we: "The subjects people talked about become films and articles. The quiet ones stop.", you: "Bring us the stories you hear on calls.", then: "Three months of work under your name. How many people it reaches, we don't promise." },
];

const READ = [
  { d: "22 December", t: "I'm sad to say it: Upwork is dead for my company.", h: "https://www.linkedin.com/posts/taha-outbound_im-sad-to-say-it-upwork-is-dead-for-my-activity-7541148090423123968-7T66" },
  { d: "26 December", t: "The biggest lie of the past couple of years: \"AI kills jobs but creates new ones, so it all works out.\"", h: "https://www.linkedin.com/posts/taha-outbound_the-biggest-lie-of-the-past-couple-of-years-activity-7542597646511652864-NAAf" },
  { d: "28 December, a film", t: "Phil sends Nadia a proposal in March. She doesn't want it, but he's so nice.", h: "https://www.linkedin.com/posts/taha-outbound_phil-sends-nadia-a-proposal-in-march-she-activity-7543375384709566464-Cjhp" },
];

export default function AuthorityPage() {
  return (
    <div className="sa">
      <header className="sa-hero pp-in">
        <h1>Known before you call.</h1>
        <div>
          <p>Posts and films for LinkedIn, on your profile and your company page, every week. Made from what you already know. You talk, we make it, you say yes.</p>
          <div className="sa-acts"><Btn href={ASK_HREF}>Get one post free</Btn><a className="pp-link" href="#month">What a month holds</a></div>
        </div>
      </header>
      <TwoFeeds />
      <div className="pp-in"><p className="sa-note">Our own posts and film, laid out as one example week.</p></div>

      <section className="pp-in sa-sec" aria-labelledby="sa-words">
        <Head id="sa-words" title={<>We interview you. Then we take out everything you wouldn&apos;t say.</>} />
        <YourWords />
      </section>

      <section className="sa-dark" id="films" aria-labelledby="sa-films">
        <TornEdge tone="ink" seed={12} />
        <div className="sa-wide">
          <Head id="sa-films" title="Short films about your buyers' world." sub="You don't go on camera. You read a script, and we draw the rest." />
          <Films />
        </div>
        <TornEdge tone="ink" side="bottom" seed={15} />
      </section>

      <section className="pp-in sa-sec" aria-labelledby="sa-five">
        <Head id="sa-five" title="One thing you know, used everywhere it works." />
        <FiveUses />
        <p className="sa-note">The film and the article are real. The other three are written for this page. 100 asks to OpenAI&apos;s model through its API, 23 December 2026.</p>
      </section>

      <section className="sa-cream" id="month" aria-labelledby="sa-month">
        <TornEdge tone="paper" seed={21} />
        <div className="pp-in">
          <Head id="sa-month" title="What a month holds." />
          <Month />
        </div>
        <TornEdge tone="paper" side="bottom" seed={24} />
      </section>

      <section className="pp-in sa-sec" aria-labelledby="sa-side">
        <Head id="sa-side" title="Your side is about two hours a month." />
        <Hours />
        <div className="sa-yours">
          <h3 className="pp-h3">What makes it yours</h3>
          <ul>
            <li><b>Your stories.</b> We write what you told us, or what we can check.</li>
            <li><b>Your yes.</b> Nothing goes out under your name without it.</li>
            <li><b>Your voice, if you want it.</b> A film can speak in it, with your written permission.</li>
            <li><b>Yours to keep.</b> Everything we made, also after you leave.</li>
          </ul>
        </div>
      </section>

      <section className="pp-in sa-sec" aria-labelledby="sa-three">
        <Head id="sa-three" title="The first three months." />
        <ol className="sa-months">
          {MONTHS.map((m) => (
            <li key={m.n}>
              <span className="sa-mh"><small>Month</small>{m.n}</span>
              <h3>{m.h}</h3>
              <dl><dt>We</dt><dd>{m.we}</dd><dt>You</dt><dd>{m.you}</dd><dt>Expect</dt><dd>{m.then}</dd></dl>
            </li>
          ))}
        </ol>
      </section>

      <section className="pp-in sa-sec sa-judge" aria-labelledby="sa-read">
        <div>
          <Head id="sa-read" title="Read three of ours." />
          <figure>
            <blockquote>&ldquo;I think communication and speed is super relevant and those are really good with Bleed.&rdquo;</blockquote>
            <figcaption>Martijn Versteeg, Group Effort. We ran their outbound email.</figcaption>
          </figure>
        </div>
        <ul>
          {READ.map((r) => <li key={r.h}><a href={r.h} target="_blank" rel="noopener noreferrer"><small>{r.d}</small><span>{r.t}</span></a></li>)}
        </ul>
        <p className="sa-next">
          Next to this: <a className="pp-link" href="/outbound/">write to the buyers you want</a>, or <a className="pp-link" href="/get-recommended-by-ai/">get named when they ask AI</a>.
        </p>
      </section>

      <section className="sa-cream" aria-labelledby="sa-q">
        <TornEdge tone="paper" seed={31} />
        <div className="pp-in sa-faq">
          <Head id="sa-q" title="Before you say yes." />
          <Faq items={FAQS} />
        </div>
      </section>

      <section className="sa-end" id="ask" aria-labelledby="sa-ask">
        <TornEdge tone="red" seed={41} />
        <div className="pp-in">
          <h2 id="sa-ask">Send us one thing you know that your market gets wrong.</h2>
          <div><p>We&apos;ll make it into a post, free.</p><AskBox /></div>
        </div>
      </section>
    </div>
  );
}
