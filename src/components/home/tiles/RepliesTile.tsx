import { loopCss, type Step } from "./loop";

/**
 * Reply handling: an inbox thread. A prospect replies (notification), our answer is drafted and sent, the prospect picks
 * a time and a call lands in the calendar. Made-up people and times, AI-generated face. Plain CSS = finished frame. D = 16s.
 */
const D = 16, H = 1.6;
const up = "opacity:0;transform:translateY(10px)";
const show = "opacity:1;transform:none";
const type = "clip-path:inset(0 100% 0 0)";
const typed = "clip-path:inset(0 0 0 0)";

const STEPS: Step[] = [
  { c: "rp-toast", at: 2.3, d: 0.45, from: "opacity:0;transform:translateY(-26px)", to: show, out: 4.0, od: 0.3, outTo: "opacity:0;transform:translateY(-26px)" },
  { c: "rp-m1", at: 3.0, d: 0.5, from: up, to: show },
  { c: "rp-int", at: 4.3, d: 0.35, from: "opacity:0;transform:scale(.4)", to: show, ease: "cubic-bezier(.34,1.56,.64,1)" },
  { c: "rp-dr", at: 5.0, d: 0.45, from: up, to: show },
  { c: "rp-d1", at: 5.6, d: 1.5, from: type, to: typed, ease: "steps(40,end)" },
  { c: "rp-d2", at: 7.2, d: 1.5, from: type, to: typed, ease: "steps(40,end)" },
  { c: "rp-lab-d", at: 4.9, d: 0.01, from: "opacity:1", to: "opacity:1", out: 9.0, od: 0.2, outTo: "opacity:0" },
  { c: "rp-lab-s", at: 9.0, d: 0.3, from: "opacity:0", to: "opacity:1" },
  { c: "rp-dr", at: 9.0, d: 0.3, from: "border-left-color:#C4161C", to: "border-left-color:#0E0E10" },
  { c: "rp-m2", at: 10.2, d: 0.5, from: up, to: show },
  { c: "rp-cal", at: 11.3, d: 0.5, from: "opacity:0;transform:translateY(12px) scale(.96)", to: show },
  { c: "rp-day", at: 11.9, d: 0.3, from: "background:#fff;color:#0E0E10", to: "background:#C4161C;color:#fff" },
  { c: "rp-ok", at: 12.2, d: 0.4, from: "opacity:0;transform:scale(.3)", to: show, ease: "cubic-bezier(.34,1.56,.64,1)" },
];
const CSS = loopCss("ot-rp", D, H, STEPS);

export default function RepliesTile() {
  return (
    <div className="ot-cv ot-rp">
      <style>{CSS}</style>
      <div className="rp-win">
        <div className="rp-bar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home-tiles/logos/gmail.png" alt="" width={16} height={16} />
          <b>Question about your onboarding calls</b>
        </div>
        <div className="rp-body">
          <div className="rp-m1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home-tiles/faces/face-priya.jpg" alt="" width={24} height={24} />
            <div>
              <b>Alex Whitfield <small>Director of Operations</small></b>
              <span>This looks useful. Can you tell me how it works for a team our size?</span>
            </div>
            <u className="rp-int">Interested</u>
          </div>
          <div className="rp-dr">
            <div className="rp-dh">
              <span className="rp-ai">B</span>
              <b>Bleed AI</b>
              <span className="rp-lab"><i className="rp-lab-d">Draft ready</i><i className="rp-lab-s">Sent</i></span>
            </div>
            <span className="rp-d1">Hi Alex, glad it helps. For a team your size we set it up and run it.</span>
            <span className="rp-d2">Would Thursday at 2:30 or Friday at 10:00 suit you for a call?</span>
          </div>
          <div className="rp-m2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home-tiles/faces/face-priya.jpg" alt="" width={18} height={18} />
            <span>Thursday at 2:30 works.</span>
          </div>
          <div className="rp-cal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home-tiles/logos/gcal.svg" alt="" width={26} height={26} />
            <div>
              <b>Call booked</b>
              <span>Thu 2:30 PM · Google Meet</span>
            </div>
            <span className="rp-week">
              {["M", "T", "W", "T", "F"].map((d, i) => (
                <i key={i} className={i === 3 ? "rp-day is-on" : ""}>{d}</i>
              ))}
            </span>
            <u className="rp-ok">✓</u>
          </div>
        </div>
      </div>
      <div className="rp-toast">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/home-tiles/logos/gmail.png" alt="" width={14} height={14} />
        <span>New reply from Alex</span>
      </div>
    </div>
  );
}
