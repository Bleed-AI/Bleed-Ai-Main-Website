import { EmailThread, DANA_THREAD, DANA, LEO, Icon, type Mail } from "@/components/lab/exhibits";
import "@/components/lab/kit/kit.css";
import "@/components/paper/moves.css";

/**
 * The opening, start to finish: the page where we found the reason, and the email that used it, answered and agreed. The words
 * that did it carry the same tint on both. The red sheet slides under, the two windows land, then the answer and the call
 * arrive. Plain CSS, so it starts with the page. All made up, and it says so. Same Dana as the rest of the page.
 */
const JOBS = [["Night shift picker", "today"], ["Night shift packer", "today"], ["Night shift lead", "2 days ago"], ["Night shift loader", "3 days ago"], ["Forklift driver, nights", "5 days ago"], ["Night shift picker", "8 days ago"], ["Night shift packer", "9 days ago"]];
const SAM = { ...LEO, from: "Sam Reyes", addr: "sam@harrowlanestaffing.com" };
const THREAD: Mail[] = [
  { ...SAM, to: "dana", when: "Tue, Jan 12, 9:04 AM", body: ["Dana,", <mark key="m" className="mv-same">Eleven night shift jobs went up for Grove City in nine days.</mark>, "We staffed two pet food warehouses in Ohio last year, nights included. Want the plan we used there? I can walk you through it on Thursday.", "Sam"] },
  { ...DANA, to: "sam", when: "Tue, Jan 12, 11:26 AM", body: ["Sure, send it. Thursday after 2 works."] },
  { ...SAM, to: "dana", when: "Tue, Jan 12, 11:41 AM", body: ["Here it is, two pages. 2:30 on Thursday, fifteen minutes?"], file: DANA_THREAD[2].file, invite: { month: "Jan", day: "14", title: "Call with Dana", when: "Thu, Jan 14, 2:30 to 2:45 PM", state: "Dana accepted" } },
];

export default function HeroStory() {
  return (
    <div className="ox-stage on" role="img" aria-label="An example, start to finish. A careers page at Brindlewood Pet Food with 11 open jobs, an email to Dana that mentions them, Dana's reply, and a call on Thursday at 2:30.">
      <div className="ox-set" aria-hidden="true">
        <i className="mv-red mv-slide" style={{ "--from": "140px" } as React.CSSProperties} />
        <div className="mv-lay ox-found">
          <div className="k-win ox-jobs">
            <p className="ox-jobs-bar"><i /><i /><i /><span><Icon n="lock" s={14} />brindlewoodpet.com/careers</span></p>
            <div>
              <small>Brindlewood Pet Food, careers</small>
              <h3><mark className="mv-same">11 open jobs</mark></h3>
              <ul>{JOBS.map(([t, d], i) => <li key={i}><b>{t}</b><span>Grove City<em>{d}</em></span></li>)}</ul>
            </div>
          </div>
        </div>
        <div className="mv-lay ox-sent" style={{ "--i": 2 } as React.CSSProperties}><EmailThread messages={THREAD} tools={false} end={false} example={false} play /></div>
      </div>
      <span className="pp-ex ox-hero-ex">Example, names made up</span>
    </div>
  );
}
