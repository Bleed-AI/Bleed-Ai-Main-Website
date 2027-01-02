"use client";
import { Ex, Head, Room, useLoop } from "../kit";

/* Four landing pages for four made-up companies, each in its own look. Names searched on 2 January 2027: none is a known company. */
const Bar = ({ u }: { u: string }) => <p className="rl-bar" aria-hidden="true"><i /><i /><i /><span>{u}</span></p>;

function Larkfield({ after }: { after: boolean }) {
  return (
    <div className={`rl-lark ${after ? "is-after" : ""}`}>
      <div className="lk-old" aria-hidden={after}><p className="lk-nav"><b>LARKFIELD REFRIGERATION INC.</b><span>Home</span><span>About</span><span>Services</span><span>News</span><span>Contact</span></p><div><p className="h">Welcome to our website</p><p>Larkfield is a leading provider of innovative refrigeration solutions, committed to quality and customer satisfaction.</p><em>Learn more</em></div><p className="lk-three"><span>Quality</span><span>Integrity</span><span>Service</span></p></div>
      <div className="lk-new" aria-hidden={!after}><p className="lk-top"><b>Larkfield</b><span><i />Joy is on call now</span></p><p className="h">Cold room down? We pick up at 3 AM.</p><p>For kitchens and food warehouses around Columbus.</p><div className="lk-pick"><p>What does the display say?</p><span>Above 8°C</span><span className="on">It’s blank</span><span>It beeps</span></div><strong>Call me back in 10 minutes</strong></div>
    </div>
  );
}
const DOCKS = [[[2, 30, "Kestrel"], [40, 26, "Norrland"], [72, 24, "Quillan"]], [[10, 38, "Hollin"], [54, 30, "Brindlewood"]], [[0, 22, "Lindqvist"], [28, 30, "Alder"], [64, 32, "Kestrel"]]] as [number, number, string][][];

export function Landing() {
  const { ref, i, go, calm } = useLoop(3, [4200, 3400, 9000], { rest: 2, loop: false }); const after = calm || i !== 1;
  return (
    <Room id="page" tone="paper" className="rl">
      <Head title="A landing page with one job." sub="One offer, one question, one button. In your look, not ours." />
      <div className="rl-wall" ref={ref}>
        <figure className="rl-a">
          <div className="rl-w"><Bar u="larkfield.example" /><Larkfield after={after} /><span className={`rl-tag ${after ? "" : "is-old"}`}>{after ? "After us" : "Before"}</span></div>
          <figcaption><b>A repair company.</b> The job: get the call. <span className="rl-tog" role="group" aria-label="Before and after"><button type="button" aria-pressed={!after} onClick={() => go(1)}>Before</button><button type="button" aria-pressed={after} onClick={() => go(2)}>After</button></span></figcaption>
        </figure>
        <figure className="rl-b">
          <div className="rl-w"><Bar u="fennimoreandpike.example" /><div className="rl-fenn"><p>Fennimore &amp; Pike</p><p className="h">Your books, closed by the 5th.</p><p className="f-s">Bookkeeping for builders with 5 to 40 people.</p><ul><li><span>1st</span>You send photos of receipts</li><li><span>3rd</span>We ask about the odd ones</li><li><span>5th</span>You know what you made</li></ul><em>See a real month</em></div></div>
          <figcaption><b>A bookkeeper.</b> The job: show a sample.</figcaption>
        </figure>
        <figure className="rl-c">
          <div className="rl-w"><Bar u="mossgatetraining.example" /><div className="rl-moss"><p className="h">Forklift tickets. At your site. In one day.</p><div><p><b>Tue 12</b>3 seats</p><p className="full"><b>Thu 14</b>full</p><p><b>Mon 18</b>8 seats</p></div><em>Hold my seats</em></div></div>
          <figcaption><b>A training company.</b> The job: fill a date.</figcaption>
        </figure>
        <figure className="rl-d">
          <div className="rl-w"><Bar u="slotwren.example" /><div className="rl-slot"><div><p>slotwren, København</p><p className="h">No more trucks queueing at 8.</p><p className="s-s">Upload last week’s deliveries. See this week without the queue.</p><em>Try it with your week</em></div><div className="s-board" aria-hidden="true">{DOCKS.map((d, k) => <div key={k}><span>Dock {k + 1}</span><p>{d.map(([x, w, n]) => <i key={n} style={{ left: `${x}%`, width: `${w}%` }}>{n}</i>)}</p></div>)}</div></div></div>
          <figcaption><b>A software company in Copenhagen.</b> The job: get them to try it.</figcaption>
        </figure>
      </div>
      <Ex>Examples. We built these four to show the range. The companies are made up.</Ex>
    </Room>
  );
}
