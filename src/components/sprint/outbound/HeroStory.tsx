/**
 * The opening: a paper hand draws ONE red line. It circles the reason, underlines the sentence that uses it, underlines the
 * reply and circles the time of the call. Each paper lands as the line reaches it. Plain CSS, so it starts with the page and
 * waits for no script. Reduced motion shows the finished board. Two drawings of the same line: wide, and phone.
 * Every size on the board is a share of its width (--u), so line and words stay together at any width.
 */
export const WIDE = "M92 126C150 112 308 114 308 151 308 191 62 193 60 153 58 122 190 107 316 116 420 128 380 288 490 286 590 284 690 288 784 282 905 274 846 168 950 160 1010 156 1060 162 1112 157 1270 146 1384 240 1306 312 1262 354 1118 360 1112 312 1110 258 1214 252 1300 280";
export const TALL = "M40 82C84 70 200 70 200 98 200 128 22 130 20 100 18 72 130 62 214 72 330 90 404 330 374 360 356 384 320 378 296 378 220 376 130 382 66 378 6 384 0 548 34 558 90 554 150 560 214 556 300 552 372 590 352 656 344 694 222 696 220 656 218 618 300 616 352 634";

export const HandImg = ({ hand }: { hand: number }) => (
  <><image href="/images/paper/hand.webp" x={-hand * 0.008} y={-hand * 0.015} width={hand} height={hand * 1.032} /><path d={`M${0.603 * hand} ${1.0 * hand}L${0.985 * hand} ${0.873 * hand}L${2.785 * hand} ${3.29 * hand}L${2.303 * hand} ${3.28 * hand}Z`} fill="#141414" style={{ stroke: "none" }} /></>
);
const Line = ({ d, box, cls, hand }: { d: string; box: string; cls: string; hand: number }) => (
  <svg className={`ox-pen ${cls}`} viewBox={box} aria-hidden="true">
    <path d={d} pathLength={1} />
    <g className="ox-hand" style={{ offsetPath: `path("${d}")` }}><g><HandImg hand={hand} /></g></g>
  </svg>
);

export default function HeroStory() {
  return (
    <div className="ox-stage" role="img" aria-label="An example, start to finish. A careers page at Brindlewood Pet Food with 11 open jobs, an email to Dana that mentions them, Dana's reply, and a call on Thursday at 2:30.">
      <div className="ox-set" aria-hidden="true">
        <div className="ox-slip s1"><small>Careers, Brindlewood Pet Food</small><b>11 open jobs</b><p>Night shift picker</p><p>Night shift packer</p><p>Night shift lead, Grove City</p></div>
        <div className="ox-slip s2"><small>To Dana Whitlock</small><p>Dana,</p><p><b>Eleven night shift jobs went up<br />for Grove City in nine days.</b></p><p>Want the plan we used there?<br />I can walk you through it on Thursday.</p></div>
        <div className="ox-slip s3"><small>Dana wrote back</small><p><b>Sure, send it.<br />Thursday after 2 works.</b></p></div>
        <div className="ox-slip s4"><strong>Thu</strong><b>2:30</b><span>Call with Dana</span></div>
        <Line d={WIDE} box="0 0 1376 462" cls="is-wide" hand={230} />
        <Line d={TALL} box="0 0 390 770" cls="is-tall" hand={150} />
      </div>
      <span className="pp-ex ox-hero-ex">Example, names made up</span>
    </div>
  );
}
