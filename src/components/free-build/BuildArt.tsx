import type { ReactNode } from "react";
import c from "./BuildArt.module.css";

/** The six things we can build, as small paper drawings (PickArt) and as the larger piece on the ticket stub (Piece). */

// a line of "text" drawn by hand: slightly uneven, never two the same
const L = ({ x, y, w, t = 2.4, tone = "ink" }: { x: number; y: number; w: number; t?: number; tone?: "ink" | "grey" | "red" }) => (
  <path d={`M${x} ${y}c${(w * 0.3).toFixed(1)} -1.1 ${(w * 0.62).toFixed(1)} 1 ${w} ${(w % 3) * 0.4 - 0.4}`} className={c[tone]} strokeWidth={t} />
);
const Page = ({ x, y, w, h, r = 0, fill = "#fff" }: { x: number; y: number; w: number; h: number; r?: number; fill?: string }) => (
  <g transform={r ? `rotate(${r} ${x + w / 2} ${y + h / 2})` : undefined}>
    <path d={`M${x + 1.4} ${y + 2.6}h${w}v${h}h-${w}z`} fill="#28201422" />
    <path d={`M${x} ${y + 0.8}l${w} -0.8l0.8 ${h}l-${w} 0.6z`} fill={fill} stroke="#DDD5C4" strokeWidth=".7" />
  </g>
);

const ART: ReactNode[] = [
  // who ChatGPT names, and the empty place where you belong
  <>
    <Page x={92} y={12} w={56} h={80} r={4} />
    <g transform="rotate(4 120 52)"><L x={100} y={26} w={38} t={4} /><L x={100} y={35} w={26} t={4} /><L x={100} y={48} w={40} tone="grey" /><L x={100} y={56} w={36} tone="grey" /><L x={100} y={64} w={40} tone="grey" /><L x={100} y={72} w={24} tone="grey" /></g>
    <Page x={16} y={14} w={84} h={78} r={-2} />
    <g transform="rotate(-2 58 53)">
      <path d="M52 21h39a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H52a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4z" fill="#EAE5DA" /><L x={54} y={28.6} w={34} t={2.6} />
      <L x={24} y={49} w={5} t={4} /><L x={35} y={49} w={44} t={3} /><L x={24} y={61} w={5} t={4} /><L x={35} y={61} w={36} t={3} />
      <L x={24} y={77} w={5} t={4} tone="red" /><path d="M36 78h34" className={c.grey} strokeWidth="2" strokeDasharray="2 5" />
      <path d="M31 80C27 70 47 67.500 62 68C79 68.500 88 74 82 81C76 87.500 40 88.500 32 81.500C30 79.600 32 76 37 73" className={c.red} strokeWidth="2.2" />
    </g>
  </>,
  // an article
  <>
    <Page x={50} y={9} w={70} h={90} r={-1.5} />
    <g transform="rotate(-1.5 85 54)">
      <L x={58} y={21} w={52} t={4.6} /><L x={58} y={30} w={36} t={4.6} />
      <path d="M58 38h54v26H58z" fill="#EAE5DA" /><path d="M65 60v-8M75 60v-13M85 60v-10M95 60v-17" className={c.ink} strokeWidth="5" /><path d="M105 60v-20" className={c.red} strokeWidth="5" />
      <L x={58} y={73} w={53} tone="grey" /><L x={58} y={80} w={48} tone="grey" /><L x={58} y={87} w={53} tone="grey" />
    </g>
  </>,
  // a post with a short video
  <>
    <Page x={42} y={10} w={86} h={88} r={1.5} />
    <g transform="rotate(1.5 85 54)">
      <circle cx="56" cy="24" r="7" fill="#17171A" /><L x={68} y={21} w={30} t={3} /><L x={68} y={28} w={20} tone="grey" t={2} />
      <L x={50} y={39} w={68} tone="grey" /><L x={50} y={46} w={52} tone="grey" />
      <path d="M50 53.500l70 -0.700l0.600 36l-70.600 0.700z" fill="#17171A" /><path d="M79.500 63.500c6 3 9.500 5 13 7.800c-4 2.600-8 5-13 7.400c-0.500-5-0.500-10 0-15.200z" fill="#C4161C" stroke="#C4161C" strokeWidth="2" strokeLinejoin="round" />
    </g>
  </>,
  // a list of buyers and two emails
  <>
    <Page x={26} y={9} w={78} h={88} r={-2} />
    <g transform="rotate(-2 65 53)">
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M34 ${20 + i * 12.5}l3 3.200c1.400-3 3-5.400 5.400-7.600`} className={c.red} strokeWidth="2.1" /><L x={48} y={21 + i * 12.5} w={[42, 34, 46, 30, 40, 36][i]} t={2.8} /></g>)}
    </g>
    {[[88, 40, 5], [98, 64, -4]].map(([x, y, r]) => <g key={x} transform={`rotate(${r} ${x + 25} ${y + 16})`}><Page x={x} y={y} w={50} h={32} fill="#F4F1EA" /><path d={`M${x + 1} ${y + 2}l24 17l24 -17.500`} className={c.ink} strokeWidth="1.8" /></g>)}
  </>,
  // the gap between them and you
  <>
    <Page x={30} y={9} w={110} h={88} r={1} />
    <g transform="rotate(1 85 53)">
      <path d="M42 84.500c28-.8 58 .6 87 0" className={c.ink} strokeWidth="2" />
      <path d="M50 83l.6-58l18-.4l.4 58z" fill="#17171A" /><path d="M76 83l.3-46l18 .3l.3 45.600z" fill="#CFC8B8" /><path d="M102 83l.4-19l18 .3l.2 18.600z" fill="#C4161C" />
      <path d="M102.500 25.500h18v33h-18z" fill="none" stroke="#C4161C" strokeWidth="1.8" strokeDasharray="3.500 4" />
    </g>
  </>,
  // face down, we pick
  <>
    <Page x={40} y={20} w={52} h={70} r={-13} fill="#EAE5DA" />
    <Page x={78} y={20} w={52} h={70} r={12} fill="#EAE5DA" />
    <Page x={58} y={12} w={54} h={76} r={-1} />
    <path d="M75.500 38.500C75 30 81 27 86.500 27.500C93.500 28 97 33 95 39.500C93 45.500 85.500 47 85 56M85 66.500v.6" className={c.red} strokeWidth="5.4" />
  </>,
];

export const PickArt = ({ i }: { i: number }) => <svg viewBox="0 0 170 106" className={c.art} aria-hidden="true" focusable="false">{ART[i]}</svg>;

const bars = (n: number[]) => n.map((w, i) => <i key={i} style={{ width: `${w}%` }} />);

/** The picked piece, with the visitor's company and name on it as they type. Decoration: the same facts are in the fields. */
export function Piece({ i, company, name }: { i: number; company: string; name: string }) {
  const co = company || "your company", who = name || "your name";
  const body = [
    <>
      <p className={c.ask}>Who should I hire for this?</p>
      <ol className={c.named}><li><i style={{ width: "62%" }} /></li><li><i style={{ width: "46%" }} /></li><li className={c.you}><b>{co}</b></li></ol>
      <p className={`${c.cap} ${c.last}`}>Who gets named today, and the article that gives you a place on the list.</p>
    </>,
    <>
      <p className={c.mast}>{co}</p>
      <p className={c.title}>The question your buyers keep asking, answered</p>
      <svg viewBox="0 0 240 62" className={c.chart}><path d="M12 56V40M44 56V31M76 56V37M108 56V24M140 56V29M172 56V17" className={c.ink} strokeWidth="17" /><path d="M208 56V8" className={c.red} strokeWidth="17" /></svg>
      <div className={c.bars}>{bars([100, 92, 97, 58])}</div>
      <p className={c.cap}>By {who}</p>
    </>,
    <>
      <div className={c.poster}><span>{who.trim().charAt(0).toUpperCase()}</span><p><b>{who}</b>{co}</p></div>
      <div className={c.bars}>{bars([96, 74])}</div>
      <div className={c.video}><svg viewBox="0 0 24 24"><path d="M7 4.500C12 7 16 9.300 20 12C15.500 15 11.500 17.300 7 19.500C6.500 14 6.500 9.500 7 4.500Z" /></svg></div>
    </>,
    <>
      <p className={c.mast}>Buyers for {co}</p>
      <ul className={c.rows}>{[70, 54, 78, 48].map((w, k) => <li key={k}><span>{k + 1}</span><i style={{ width: `${w}%` }} /></li>)}<li><span>50</span><i style={{ width: "62%" }} /></li></ul>
      <div className={c.mails}><b>Email 1</b><b>Email 2</b></div>
    </>,
    <>
      <div className={c.versus}><p><b>Them</b></p><p><b>{co}</b></p></div>
      {["Articles", "LinkedIn", "Reviews", "Named by AI"].map((t, k) => <div key={t} className={c.gap}><span>{t}</span><i style={{ width: `${[88, 72, 54, 60][k]}%` }} /><i className={c.mine} style={{ width: `${[34, 48, 66, 12][k]}%` }} /></div>)}
    </>,
    <>
      <p className={c.title}>We read {company || "your site"} first.</p>
      <p className={c.say}>Then we make the piece that would help you most, and tell you why we picked it.</p>
      <div className={`${c.bars} ${c.last}`}>{bars([100, 88, 96, 40])}</div>
    </>,
  ][i];
  return <div className={c.piece} aria-hidden="true">{body}</div>;
}
