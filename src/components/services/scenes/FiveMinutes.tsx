import c from "./FiveMinutes.module.css";

/** A question at 12:39 and its answer at 12:44, with the five minutes between them cut out of a paper clock. */
const at = (minute: number, r: number) => { const a = (minute * 6 - 90) * (Math.PI / 180); return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`; };

export default function FiveMinutes() {
  return (
    <div className={`${c.row} rv`}>
      <div className={c.card}>
        <p className={c.time}><b>12:39</b> They ask</p>
        <p className={c.q}>What actually moves the needle there, mostly content and mentions, or something structural on the site itself?</p>
      </div>
      <svg className={c.clock} viewBox="0 0 200 200" role="img" aria-label="Five minutes later">
        <circle cx="101" cy="104" r="95" fill="rgba(40,32,20,.14)" />
        <circle cx="100" cy="100" r="95" fill="#fff" />
        <path className={c.slice} d={`M100 100L${at(39, 95)}A95 95 0 0 1 ${at(44, 95)}Z`} fill="#C4161C" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${at(i * 5, 90)}L${at(i * 5, i % 3 ? 82 : 76)}`} stroke="#0E0E10" strokeWidth={i % 3 ? 2 : 3.4} strokeLinecap="round" />)}
        <path d={`M100 100L${at(3.7, 46)}`} stroke="#0E0E10" strokeWidth="6.5" strokeLinecap="round" />
        <path className={c.hand} d={`M100 100L${at(44, 73)}`} stroke="#0E0E10" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="100" cy="100" r="6.5" fill="#0E0E10" />
      </svg>
      <div className={`${c.card} ${c.ours}`}>
        <p className={c.time}><b>12:44</b> We answer</p>
        <p className={c.a}>honestly both, but structure first. [...] assistants lean on pages that answer the exact question, so a clear page per service and industry is the fastest win.</p>
        <p className={c.a}>then mentions where they read most: reddit, wikipedia and lists [...]. content comes last, to feed those two.</p>
      </div>
    </div>
  );
}
