import { Scene, css } from "../kit/kit";
import { FREE_BUILD } from "@/lib/offer";
import { Icon } from "../exhibits";
import "./A.css";

/** Same brief, twice. Really run: 30 December 2026, gpt-6.3-astra through OpenAI's API, one call, the first answer, word for word.
 *  Prompt and raw answer: campaign-master clients/bleedai/strategy/sprint-2027-01/lab/same-brief/. Its email has 82 words, ours 54.
 *  The seller and the buyer are made up, so what happens after ours is sent is an example and says so. */
const BRIEF = ["Write a cold email for my company, Rotafield. We make shift planning software for warehouses. It costs $400 a month.", "It goes to Megan Cole, operations director at Keld Cold Storage in Ohio, 140 people. They opened a second site on 3 December, and they have four job ads out for shift leads. We've never spoken.", "I want her to write back. We don't have any customer results we can show yet, so don't make any up."];
const THEIRS = ["Hi Megan,", "I saw that Keld opened a second site in December and is hiring four shift leads. I was curious how you're handling shift planning across the two locations.", "With 140 people on the team, I imagine keeping coverage balanced across both sites could get complicated.", "We built Rotafield specifically for warehouse shift planning. It's $400 a month.", "Are you happy with how you're managing schedules today, or is that something you're looking to improve as the second site gets up and running?", "Best,\n[Your name]\nRotafield"];
const OURS: [string, string?, string?][] = [
  ["Megan, two sites usually means two shift plans, and nobody who can see both."],
  ["You opened the second one on 3 December and there are four shift lead ads out. Are people leaving, or are there just more shifts to cover?", "A question only she can answer.", "The facts are from the brief. We use them to ask, not to show we looked."],
  ["I've drawn how 140 people could run from one plan across both. Can I send it over?", "We ask to send something, not for her time.", "And the plan is really drawn before we write that."],
];
const TODO = ["Find Megan's address", "Check it's still hers", "Get it past the spam filter", "Answer her when she writes back", "Write again when she doesn't"];
const NEXT: [string, string, string?][] = [
  ["Address found and checked", "Sent from a domain bought for this. Yours never sends a cold email."],
  ["Megan writes back", "", "\"More shifts. What does it cost?\""],
  ["Penn, our AI, answers", "", "\"$400 a month for both sites. Here's the plan I mentioned, with your two docks on it.\""],
  ["She goes quiet", "Penn waits, then sends something new. Never \"just checking in\"."],
  ["Megan names a day", "Now it's your turn. One call."],
];

export default function WhyA() {
  return (
    <Scene room="paperroom" label="The same brief, given to ChatGPT and to us" className="whyA">
      <div className="k-in">
        <h2 className="k-h2">ChatGPT wrote a good email. <span className="k-soft">Then it was your turn again.</span></h2>
        <div className="whyA-two">
          <article className="whyA-l">
            <h3 className="k-h3">ChatGPT</h3>
            <div className="x xq k-win"><div className="xq-bar" aria-hidden="true"><Icon n="menu" /><b>ChatGPT <Icon n="down" s={16} /></b><Icon n="share" /></div><div className="xq-in">
              <div className="xq-q whyA-q">{BRIEF.map((t) => <p key={t}>{t}</p>)}</div>
              <div className="whyA-ans"><p><b>Subject:</b> Shift planning at Keld&apos;s second site</p>{THEIRS.map((t) => <p key={t}>{t}</p>)}</div>
              <div className="xq-do" aria-hidden="true"><Icon n="copy" s={18} /><Icon n="like" s={18} /><Icon n="dislike" s={18} /><Icon n="share" s={18} /></div>
            </div></div>
            <p className="whyA-turn">Still yours to do</p>
            <ul>{TODO.map((t) => <li key={t}>{t}</li>)}</ul>
          </article>
          <article className="whyA-r">
            <h3 className="k-h3">Us, from the same brief</h3>
            <div className="whyA-stack">
              <span className="k-red k-slide whyA-red" aria-hidden="true" />
              <div className="k-win k-lay whyA-ours">
                <div className="whyA-mail"><p className="whyA-s">the second site</p>
                  {OURS.map(([t, a, b]) => <div key={t} className="whyA-row"><p>{t}</p>{a && <p className="whyA-note"><b>{a}</b> {b}</p>}</div>)}
                  <div className="whyA-row"><p>Dan, Rotafield</p><p className="whyA-note"><b>54 words.</b> We sent our own pitch at two lengths. 54 words reached 85% of Microsoft inboxes, 84 words 9.5%. <a className="k-link" href="/blog/cold-email-length-microsoft-spam/">See the test</a></p></div>
                </div>
                <ol className="whyA-next"><li className="whyA-eg">What happens next, an example</li>{NEXT.map(([a, b, q], i) => <li key={a} className="k-line" style={css({ "--i": i })}><b>{a}</b><span>{q ? <q>{q.replace(/"/g, "")}</q> : b}</span></li>)}</ol>
              </div>
            </div>
          </article>
        </div>
        <div className="whyA-foot"><p className="k-cap">ChatGPT&apos;s email is its first answer, word for word, from OpenAI&apos;s newest model on 30 December 2026, through its API. Rotafield, Keld and Megan don&apos;t exist.</p><a className="k-btn" href={FREE_BUILD.href} data-penn-cta="">{FREE_BUILD.label}</a></div>
      </div>
    </Scene>
  );
}
