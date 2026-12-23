/**
 * Penn, our AI assistant, as layered cut paper. The body is one picture; the face, arm and props are drawn on top, so his
 * eyes can follow you, blink and close, and his mouth can change. Works on the server as a still picture.
 */
export type Mood = "calm" | "waving" | "thinking" | "reading" | "happy" | "proud" | "celebrating" | "sleeping";
const LID = "#D84C47", LID2 = "#C43A38", INK = "#5A1015", NAVY = "#232E40";
// how far the upper lid is down (0 open, 1 shut) and where he looks when nobody moves the pointer
const EYES: Record<Mood, { lid: number; x: number; y: number }> = {
  calm: { lid: 0.24, x: 0, y: 2 }, waving: { lid: 0.12, x: 6, y: -2 }, thinking: { lid: 0.2, x: 16, y: -20 }, reading: { lid: 0.46, x: 0, y: 26 },
  happy: { lid: 0.2, x: 0, y: 0 }, proud: { lid: 0.56, x: 0, y: 6 }, celebrating: { lid: 0, x: 0, y: 0 }, sleeping: { lid: 1, x: 0, y: 10 },
};
const EYE = [{ cx: 346, cy: 510 }, { cx: 677, cy: 510 }];

export default function PennFace({ mood = "calm", className = "", alt = "Penn, BleedAI's AI assistant, a round red paper character" }: { mood?: Mood; className?: string; alt?: string }) {
  const e = EYES[mood], open = mood === "waving" || mood === "happy" || mood === "celebrating";
  return (
    <span className={`penn ${className}`} data-mood={mood}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="penn-arm" src="/images/paper/penn-arm.webp" alt="" width={64} height={104} draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="penn-body" src="/images/paper/penn-body.webp" alt={alt} width={320} height={366} draggable={false} />
      <svg className="penn-face" viewBox="131 62 750 858" aria-hidden="true" focusable="false">
        {EYE.map((c, i) => (
          <g key={i} transform={`translate(${c.cx} ${c.cy})`}>
            {mood === "celebrating" ? (
              <path d="M-58 22C-38 -34 38 -34 58 22" fill="none" stroke={INK} strokeWidth="20" strokeLinecap="round" />
            ) : (
              <>
                <clipPath id={`penn-e${i}`}><circle r="74" /></clipPath>
                <circle cy="7" cx="4" r="77" fill="#7d1a1c" opacity=".35" />
                <g clipPath={`url(#penn-e${i})`}>
                  <circle r="74" fill="#FBF8F2" />
                  <g className="penn-pupil" style={{ transform: `translate(${e.x}px, ${e.y}px)` }}>
                    <circle r="43" fill={NAVY} />
                    <circle cx="15" cy="-15" r="13" fill="#fff" />
                  </g>
                  <rect x="-80" y="50" width="160" height="60" fill={LID2} opacity={mood === "sleeping" ? 0 : 1} rx="30" />
                  <g className="penn-lid" style={{ transform: `translateY(${(-152 + 152 * e.lid).toFixed(1)}px)` }}>
                    <rect x="-84" y="-76" width="168" height="152" fill="#8d2123" opacity=".35" transform="translate(0 6)" />
                    <rect x="-84" y="-76" width="168" height="152" fill={LID} />
                    <path d="M-84 76Q0 92 84 76" fill={LID} />
                  </g>
                </g>
                {mood === "sleeping" && <path d="M-56 10Q0 50 56 10" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />}
              </>
            )}
          </g>
        ))}
        {open ? (
          <g>
            <path d="M418 618C404 616 398 632 404 650C420 706 462 728 510 728C560 728 598 704 614 652C620 632 612 614 598 618C572 626 548 640 508 640C468 640 444 626 418 618Z" fill={INK} />
            <path d="M447 704C452 676 484 672 508 682C534 672 568 676 573 700C556 720 534 728 510 728C486 728 464 720 447 704Z" fill="#EFC0B8" />
          </g>
        ) : mood === "thinking" ? (
          <ellipse cx="528" cy="672" rx="22" ry="17" fill={INK} />
        ) : (
          <path d={mood === "sleeping" ? "M478 672Q510 688 542 672" : "M452 654Q510 706 568 654"} fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
        )}
        {mood === "reading" && (
          <g className="penn-page">
            <path d="M322 742L506 768L506 930L322 900Z" fill="#fff" /><path d="M690 742L506 768L506 930L690 900Z" fill="#F4F1EA" />
            <path d="M350 786L480 804M350 818L480 836M350 850L450 864M662 786L534 804M662 818L534 836" stroke="#BDB6A6" strokeWidth="9" strokeLinecap="round" />
          </g>
        )}
        {mood === "celebrating" && (
          <g className="penn-bits">
            {[[190, 150, 20, "#C4161C"], [300, 80, -30, "#17171A"], [740, 90, 35, "#C4161C"], [840, 190, -15, "#CFC8B8"], [160, 330, 50, "#CFC8B8"], [862, 380, 12, "#17171A"]].map(([x, y, r, f], i) => (
              <rect key={i} x={-13} y={-9} width="28" height="17" fill={String(f)} transform={`translate(${x} ${y}) rotate(${r})`} />
            ))}
          </g>
        )}
      </svg>
      {mood === "sleeping" && <span className="penn-z" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span>}
    </span>
  );
}
