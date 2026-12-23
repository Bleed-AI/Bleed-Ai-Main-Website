"use client";

import { useRef, type ReactNode } from "react";
import { useLoop } from "./useLoop";

/**
 * Three pieces of our own finished work, on paper, with one line cut out of each: the same move as the opening of the page.
 * Titles and numbers are the ones on the published pieces. The still picture shows the line lifted out; the short loop cuts it again.
 */
function Paper({ rot, children }: { rot: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLoop(ref, (tl, q) => {
    tl.set(q(".pt-strip"), { x: 0, y: 0, rotation: 0 })
      .to(q(".pt-strip"), { y: -3, rotation: -1.2, duration: 0.25, ease: "steps(3)" }, 0.5)
      .to(q(".pt-strip"), { x: 22, y: 15, rotation: 2.4, duration: 0.6, ease: "steps(7)" }, ">0.1")
      .to({}, { duration: 2.8 });
  });
  return <div ref={ref} className="ta pt"><div className="pt-paper" style={{ rotate: `${rot}deg` }}>{children}</div></div>;
}
const Cut = ({ tone, children }: { tone: "red" | "ink" | "grey"; children: ReactNode }) => <p className="pt-hole"><span className={`pt-strip is-${tone}`}>{children}</span></p>;

export const ArticlePaper = () => (
  <Paper rot={-1.4}>
    <p className="pt-site"><i />bleedai.com/blog</p>
    <p className="pt-big">How long should a cold email be?</p>
    <p>We sent our pitch at different lengths to Microsoft inboxes.</p>
    <Cut tone="ink">At 84 words, 9.5% arrived</Cut>
    <p>Cut to 54 words, 85% did.</p>
  </Paper>
);
export const PostPaper = () => (
  <Paper rot={1.3}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <p className="pt-who"><img src="/images/home/taha-face.webp" alt="" width={36} height={36} loading="lazy" /><span><b>Taha Anwar</b>Founder, BleedAI</span></p>
    <p>Your cold email is probably</p>
    <Cut tone="red">too long for Outlook.</Cut>
    <p>We tested it on 84 inboxes.</p>
    <p className="pt-re">Comment · Repost · Send</p>
  </Paper>
);
export const CheckPaper = () => (
  <Paper rot={-0.9}>
    <p className="pt-site"><i />bleedai.com/who-ai-names</p>
    <p className="pt-big">Who AI names for managed IT</p>
    <p>Four assistants, 48 answers in all.</p>
    <Cut tone="red">Two firms: 28 of 48 each</Cut>
    <p>More than half of all answers.</p>
  </Paper>
);
