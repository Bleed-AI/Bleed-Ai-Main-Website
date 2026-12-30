"use client";
import { useState } from "react";
import { Btn } from "@/components/paper/Pieces";

const PICK = [4, 8, 12] as const;

/** What a month holds. The pace is printed beside the word, never in a hover. Numbers: sprint-2027-01/PRICING-MODEL.md. */
export default function Month() {
  const [films, setFilms] = useState<number>(4);
  return (
    <div className="sa-month">
      <div className="sa-rows">
        <div className="sa-row">
          <h3>Unlimited posts</h3>
          <div><p><b>Up to 5 a week, across both pages.</b> Text, pictures, and carousels people swipe through.</p>
            <div className="sa-week" aria-hidden="true">{["M", "T", "W", "T", "F"].map((d, i) => <i key={i} className={i % 2 ? "is-co" : "is-you"}>{d}</i>)}</div>
          </div>
        </div>
        <div className="sa-row">
          <h3>
            <span className="sa-pick" role="group" aria-label="Films a month">
              {PICK.map((n) => <button key={n} type="button" aria-pressed={films === n} onClick={() => setFilms(n)}>{n}</button>)}
            </span> films
          </h3>
          <div><p><b>4, 8 or 12 a month, up to 90 seconds each.</b> Any style. Each comes with its post and a wide cut for your website.</p>
            <div className="sa-frames" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} className={i < films ? "is-on" : ""} />)}</div>
          </div>
        </div>
        <div className="sa-row">
          <h3>The founder interview</h3>
          <div><p><b>30 minutes, once a month.</b> We ask what only you can answer, and write from that.</p></div>
        </div>
        <div className="sa-row">
          <h3>Your articles, twice</h3>
          <div><p><b>Every article can also become a LinkedIn article draft.</b> We lay it out, you press publish.</p></div>
        </div>
      </div>
      <aside className="sa-price">
        <h3>$2,500<small>a month</small></h3>
        <p>Launch, the plan to start with:</p>
        <ul>
          <li>Unlimited posts, up to 5 a week</li>
          <li>Unlimited articles, up to 1 new one a week</li>
          <li>4 films{films > 4 && <small>{films} films raise the total. Set it on the pricing page.</small>}</li>
          <li>LinkedIn outreach, up to 600 connection requests</li>
          <li>Up to 2 giveaway posts</li>
          <li>Your LinkedIn profile rewritten, then a listing a month</li>
          <li>Up to 20 sites asked to name you</li>
          <li>A strategy call</li>
        </ul>
        <p>Month to month. Every outside tool is paid by us.</p>
        <Btn href="/pricing/" plain>Shape your own month</Btn>
      </aside>
    </div>
  );
}
