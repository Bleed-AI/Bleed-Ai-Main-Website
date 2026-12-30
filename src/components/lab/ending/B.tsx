import { FreeButton, Scene } from "../kit/kit";
import "./B.css";

/** FIFTEEN MINUTES WITH TAHA. The founder and the final ask in one screen. Facts: TahaFounder.tsx (on the site) and the live /book-call/ page ("founder, not a salesperson. No pitch deck."). */
export default function EndingB() {
  return (
    <Scene room="ink" className="endB" label="Talk to Taha">
      <div className="endB-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/lab-media/people/taha-close.webp" alt="Taha Anwar at his desk" width={1280} height={1708} />
      </div>
      <div className="k-in">
        <div className="endB-text">
          <h2 className="k-h1">Talk to me, not a salesman.</h2>
          <p className="k-p">I’m an engineer. I taught AI to more than a million students, and I run marketing the same way: make one thing properly, then measure what it does.</p>
          <p className="endB-who"><b>Taha Anwar</b>Founder, BleedAI</p>
          <div className="endB-do"><a className="k-btn" href="/book-call/">Book 15 minutes with me</a><FreeButton kind="is-line">Get your first piece free</FreeButton></div>
        </div>
      </div>
    </Scene>
  );
}
