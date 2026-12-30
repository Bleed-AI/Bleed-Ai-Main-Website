"use client";
import { LinkedInPost } from "@/components/lab/exhibits";
import "@/components/lab/kit/kit.css";
import "@/components/paper/moves.css";
import { useSeen } from "./hooks";

/**
 * Showpiece 2. What our founder sent us, word for word, and the post it became. The same phrase carries the same tint on
 * both, and the pairs light up one after the other. Then two lines an AI draft had and the post did not, with the reason.
 * Sources: his note of 21 December 2026, his post of 22 December, his post of 30 November (all in the notes file).
 */
const POST = "https://www.linkedin.com/posts/taha-outbound_im-sad-to-say-it-upwork-is-dead-for-my-activity-7541148090423123968-7T66";
const NIGHT = "https://www.linkedin.com/posts/taha-outbound_last-weekend-my-team-wrote-20-linkedin-posts-activity-7533175552203976704-9JNO";

const CUTS = [
  { line: "One free check that doubled our LinkedIn acceptance rate.", why: "We never measured that." },
  { line: "The lists got smaller. The replies didn't.", why: "Sounds great. Nobody had counted the replies." },
];
const BACK = [3, 8, 12, 17]; // drafts 4, 9, 13 and 18 of 20

const M = ({ n, children }: { n: 1 | 2 | 3; children: React.ReactNode }) => <mark className={`sa-m m${n}`} style={{ "--n": n } as React.CSSProperties}>{children}</mark>;

export default function YourWords() {
  const [pair, seen] = useSeen<HTMLDivElement>(0.35);
  const [cuts, cutSeen] = useSeen<HTMLDivElement>(0.3);
  return (
    <>
      <div ref={pair} className={`sa-pair ${seen ? "is-on on" : ""}`}>
        <figure className="sa-said mv-lay">
          <figcaption>What Taha sent us, 21 December</figcaption>
          <div className="sa-chat">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/taha-headshot.jpg" alt="" width={40} height={40} />
            <blockquote>
              <M n={1}>I&apos;m very Sad to say that Upwork is Now Dead for my company</M> even though <M n={2}>we made a lot of Money From it</M> and have <M n={3}>100% Success scores</M>….
            </blockquote>
          </div>
          <small>Copied as he typed it.</small>
        </figure>
        <figure className="sa-made mv-lay" style={{ "--i": 2 } as React.CSSProperties}>
          <figcaption>The post it became, 22 December</figcaption>
          <LinkedInPost when="22 Dec" media={null} text={[
            <M key="1" n={1}>I&apos;m sad to say it: Upwork is dead for my company.</M>,
            <M key="2" n={2}>It made us $400K+.</M>,
            <M key="3" n={3}>We still hold a 100% Job Success score there.</M>,
          ]} />
          <p className="sa-fact">The $400K+ is on our public Upwork page. <a className="pp-link" href={POST} target="_blank" rel="noopener noreferrer">Read the whole post on LinkedIn</a></p>
        </figure>
      </div>

      <div ref={cuts} className={`sa-cuts ${cutSeen ? "is-on on" : ""}`}>
        <div className="sa-twenty">
          <h3 className="pp-h3">AI drafted 20 posts for Taha. Four went back.</h3>
          <p>They used words he&apos;d never say out loud.</p>
          <div className="sa-slips" role="img" aria-label="Twenty drafts, four of them sent back">
            {Array.from({ length: 20 }, (_, i) => <i key={i} className={BACK.includes(i) ? "is-back" : ""} style={{ "--i": BACK.indexOf(i) } as React.CSSProperties} />)}
          </div>
        </div>
        <div className="sa-red">
          <h3 className="pp-h3">Two lines that didn&apos;t make it.</h3>
          <ul>
            {CUTS.map((c, i) => (
              <li key={c.line} style={{ "--i": i } as React.CSSProperties}>
                <q>{c.line}</q>
                <span className="sa-why mv-line"><b>Cut</b>{c.why}</span>
              </li>
            ))}
          </ul>
          <a className="pp-link" href={NIGHT} target="_blank" rel="noopener noreferrer">He told the story himself</a>
        </div>
      </div>
    </>
  );
}
