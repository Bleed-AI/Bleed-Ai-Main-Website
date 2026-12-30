"use client";
import { useEffect, useRef, useState } from "react";
import { calm, useSeen } from "./hooks";

/**
 * Showpiece 2. What our founder sent us, word for word, and the post it became. The same phrase carries the same marker
 * on both sheets and a line joins the two. Then two lines an AI draft had and the post did not: the red pen takes them out.
 * Sources: his note of 21 December 2026, his post of 22 December, his post of 30 November (all in the notes file).
 */
const POST = "https://www.linkedin.com/posts/taha-outbound_im-sad-to-say-it-upwork-is-dead-for-my-activity-7541148090423123968-7T66";
const NIGHT = "https://www.linkedin.com/posts/taha-outbound_last-weekend-my-team-wrote-20-linkedin-posts-activity-7533175552203976704-9JNO";

const CUTS = [
  { line: "One free check that doubled our LinkedIn acceptance rate.", why: "We never measured that." },
  { line: "The lists got smaller. The replies didn't.", why: "Sounds great. Nobody had counted the replies." },
];
const BACK = [3, 8, 12, 17]; // drafts 4, 9, 13 and 18 of 20

const M = ({ n, side, children }: { n: 1 | 2 | 3; side: "a" | "b"; children: React.ReactNode }) => (
  <mark className={`sa-m m${n}`} data-m={`${side}${n}`}>{children}</mark>
);

export default function YourWords() {
  const [pair, seen] = useSeen<HTMLDivElement>(0.45);
  const [cuts, cutSeen] = useSeen<HTMLDivElement>(0.4);
  const [lines, setLines] = useState<string[]>([]);
  const hand = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = pair.current;
    if (!el) return;
    const draw = () => {
      if (window.innerWidth < 900) { setLines([]); return; }
      const o = el.getBoundingClientRect();
      const at = (k: string, end: boolean) => {
        const r = Array.from(el.querySelector(`[data-m="${k}"]`)?.getClientRects() ?? []);
        if (!r.length) return null;
        const q = end ? r.reduce((a, b) => (b.right > a.right ? b : a)) : r[0];
        return { x: (end ? q.right + 3 : q.left - 4) - o.left, y: q.top + q.height / 2 - o.top };
      };
      setLines([1, 2, 3].map((n) => {
        const a = at(`a${n}`, true), b = at(`b${n}`, false);
        if (!a || !b) return "";
        const m = (b.x - a.x) * 0.5;
        return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}C${(a.x + m).toFixed(1)} ${a.y.toFixed(1)} ${(b.x - m).toFixed(1)} ${b.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }));
    };
    draw();
    document.fonts?.ready.then(draw);
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pair]);

  // The paper hand with the red pen follows the strike through both lines, then rests at the edge.
  useEffect(() => {
    const el = cuts.current, h = hand.current;
    if (!cutSeen || !el || !h || calm() || window.innerWidth < 900 || !h.animate) return;
    const home = h.getBoundingClientRect(), tip = { x: home.left + home.width * 0.02, y: home.top + home.height * 0.03 };
    const k: Keyframe[] = [{ transform: "translate(160px, 260px) rotate(12deg)", offset: 0 }];
    const total = 3900;
    el.querySelectorAll("del").forEach((d, i) => {
      const rs = Array.from(d.getClientRects()), W = rs.reduce((a, r) => a + r.width, 0);
      let t = 500 + i * 1500;
      rs.forEach((r) => {
        const y = r.top + r.height * 0.56 - tip.y, dt = (r.width / W) * 800;
        k.push({ transform: `translate(${r.left - tip.x}px, ${y}px)`, offset: Math.min(1, t / total) });
        t += dt;
        k.push({ transform: `translate(${r.right - tip.x}px, ${y + 2}px) rotate(-3deg)`, offset: Math.min(1, (t - 1) / total) });
      });
    });
    k.push({ transform: "none", offset: 1 });
    h.animate(k, { duration: total, easing: "linear" });
  }, [cutSeen, cuts]);

  return (
    <>
      <div ref={pair} className={`sa-pair ${seen ? "is-on" : ""}`}>
        <svg className="sa-wires" aria-hidden="true">{lines.map((d, i) => d && <path key={i} d={d} pathLength={1} style={{ "--i": i } as React.CSSProperties} />)}</svg>
        <figure className="sa-said">
          <figcaption>What Taha sent us, 21 December</figcaption>
          <blockquote>
            <p>
              <M n={1} side="a">I&apos;m very Sad to say that Upwork is Now Dead for my company</M> even though <M n={2} side="a">we made a lot of Money From it</M> and have <M n={3} side="a">100% Success scores</M>….
            </p>
          </blockquote>
          <small>Copied as he typed it.</small>
        </figure>
        <figure className="sa-made">
          <figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/taha-headshot.jpg" alt="" width={44} height={44} />
            <span><b>Taha Anwar</b><small>The post, 22 December</small></span>
          </figcaption>
          <blockquote>
            <p><M n={1} side="b">I&apos;m sad to say it: Upwork is dead for my company.</M></p>
            <p><M n={2} side="b">It made us $400K+.</M></p>
            <p><M n={3} side="b">We still hold a 100% Job Success score there.</M></p>
          </blockquote>
          <p className="sa-fact">The $400K+ is on our public Upwork page. Every number has to come from somewhere.</p>
          <a className="pp-link" href={POST} target="_blank" rel="noopener noreferrer">Read the whole post on LinkedIn</a>
        </figure>
      </div>

      <div ref={cuts} className={`sa-cuts ${cutSeen ? "is-on" : ""}`}>
        <div className="sa-twenty">
          <h3 className="pp-h3">AI drafted 20 posts for Taha. Four went back.</h3>
          <p>They used words he&apos;d never say out loud.</p>
          <div className="sa-slips" role="img" aria-label="Twenty drafts, four of them pulled out">
            {Array.from({ length: 20 }, (_, i) => <i key={i} className={BACK.includes(i) ? "is-back" : ""} style={{ "--i": BACK.indexOf(i) } as React.CSSProperties} />)}
          </div>
        </div>
        <div className="sa-red">
          <h3 className="pp-h3">Two lines that didn&apos;t make it.</h3>
          <ul>
            {CUTS.map((c, i) => (
              <li key={c.line} style={{ "--c": i } as React.CSSProperties}>
                <del>{c.line}</del>
                <span className="sa-why">{c.why}</span>
              </li>
            ))}
          </ul>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={hand} className="sa-hand" src="/images/paper/hand.webp" alt="" width={560} height={578} loading="lazy" />
          <a className="pp-link" href={NIGHT} target="_blank" rel="noopener noreferrer">He told the story himself</a>
        </div>
      </div>
    </>
  );
}
