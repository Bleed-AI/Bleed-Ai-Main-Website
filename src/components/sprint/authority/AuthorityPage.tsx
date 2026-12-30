import { Btn, Faq, TornEdge } from "@/components/paper/Pieces";
import TwoFeeds from "./TwoFeeds";
import YourWords from "./YourWords";
import Films from "./Films";
import FiveUses from "./FiveUses";
import Month from "./Month";
import Hours from "./Hours";
import Months from "./Months";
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

const READ: { d: string; t: string; h: string; film?: boolean }[] = [
  { d: "22 December", t: "I'm sad to say it: Upwork is dead for my company.", h: "https://www.linkedin.com/posts/taha-outbound_im-sad-to-say-it-upwork-is-dead-for-my-activity-7541148090423123968-7T66" },
  { d: "26 December", t: "The biggest lie of the past couple of years: \"AI kills jobs but creates new ones, so it all works out.\"", h: "https://www.linkedin.com/posts/taha-outbound_the-biggest-lie-of-the-past-couple-of-years-activity-7542597646511652864-NAAf" },
  { film: true, d: "28 December, a film", t: "Phil sends Nadia a proposal in March. She doesn't want it, but he's so nice.", h: "https://www.linkedin.com/posts/taha-outbound_phil-sends-nadia-a-proposal-in-march-she-activity-7543375384709566464-Cjhp" },
];

export default function AuthorityPage() {
  return (
    <div className="sa">
      <header className="sa-hero pp-in">
        <h1>Known before you call.</h1>
        <div>
          <p>Posts and short animated films for LinkedIn, on your profile and your company page, every week. You talk, we make it, you say yes.</p>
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
        <div className="pp-in">
          <Head id="sa-films" title="Short films about your buyers' world." sub="You don't go on camera." />
          <Films />
        </div>
        <TornEdge tone="ink" side="bottom" seed={15} />
      </section>

      <section className="pp-in sa-sec" aria-labelledby="sa-five">
        <Head id="sa-five" title="One thing you know, used everywhere it works." />
        <FiveUses />
        <p className="sa-note">The film and the article are real, the other three are written for this page. OpenAI&apos;s model through its API, 23 December 2026.</p>
      </section>

      <section className="sa-cream" id="month" aria-labelledby="sa-month">
        <div className="pp-in">
          <Head id="sa-month" title="What a month holds." />
          <Month />
        </div>
      </section>

      <section className="pp-in sa-sec" aria-labelledby="sa-side">
        <Head id="sa-side" title="Your side is about two hours a month." />
        <Hours />
        <div className="sa-yours">
          <h3 className="pp-h3">What makes it yours</h3>
          <ul>
            <li><b>Your stories,</b> or what we can check.</li>
            <li><b>Your yes.</b> No post, film or article goes out without it.</li>
            <li><b>Your voice</b> in a film, if you give it to us in writing.</li>
            <li><b>Yours to keep,</b> also after you leave.</li>
          </ul>
        </div>
      </section>

      <section className="pp-in sa-sec" aria-labelledby="sa-three">
        <Head id="sa-three" title="The first three months." />
        <Months />
      </section>

      <section className="pp-in sa-sec sa-judge" aria-labelledby="sa-read">
        <div>
          <Head id="sa-read" title="Read three of ours." />
          <p className="sa-next">
            Next to this: <a className="pp-link" href="/outbound/">write to the buyers you want</a>, or <a className="pp-link" href="/get-recommended-by-ai/">get named when they ask AI</a>.
          </p>
        </div>
        <ul>
          {READ.map((r) => <li key={r.h}><a href={r.h} target="_blank" rel="noopener noreferrer"><small>{r.d}</small><span>{r.t}</span>{r.film && <i aria-hidden="true" style={{ backgroundImage: "url(/images/sprint-authority/circle-back.jpg)" }} />}</a></li>)}
        </ul>
      </section>

      <section className="pp-in sa-sec sa-faq" aria-labelledby="sa-q">
        <Head id="sa-q" title="Before you say yes." />
        <div>
          <Faq items={FAQS.slice(0, 4)} />
          <details className="sa-moreq"><summary><span>Five more questions</span></summary><Faq items={FAQS.slice(4)} /></details>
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
