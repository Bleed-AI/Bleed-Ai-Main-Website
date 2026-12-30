"use client";
import { useState } from "react";
import { JOBS } from "@/components/sprint/home/jobs";
import { css, Film, Scene } from "../kit/kit";
import "./B.css";

/** THE THIRTY JOBS. One big paragraph of job titles; press one and see it done. Jobs and their facts: components/sprint/home/jobs.ts (each `real` line has its row in the proof sheet).
 *  Every picture is a piece we made: public/images/lab/wall (counted in made.ts), free-build samples. */
const W = "/images/lab/wall/", SHOW: Record<string, string> = {
  list: W + "p-three-databases.webp", check: W + "valid-left-2015.webp", inbox: W + "credit-score.webp", email: W + "a-cold-email-length-microsoft-spam.webp", test: W + "a-does-a-longer-cold-email-get-more-replies.webp", reply: W + "p-no-reply.webp", follow: W + "p-bring-something.webp", meet: W + "p-dead-end.webp", linkedin: W + "p-pt-software.webp",
  old: W + "in-real-life.webp", post: W + "p-build-yourself.webp", carousel: W + "p-four-habits.webp", schedule: W + "circle-back.webp", script: "film:l-ovens", animate: "film:l-knock-a-song", sound: "film:l-forty-chairs", cut: "film:l-sunday-homepage",
  research: W + "a-what-people-reply-to-cold-emails.webp", article: W + "a-does-chatgpt-recommend-your-company.webp", chart: W + "a-chatgpt-same-question-different-answers.webp", fact: W + "p-night-shift.webp", aicheck: W + "a-ai-search-citation-study-2026.webp", rival: W + "p-one-market.webp", site: W + "a-does-chatgpt-read-your-website.webp", listing: W + "a-how-small-companies-get-recommended-by-chatgpt.webp", chase: W + "a-what-sources-does-chatgpt-use.webp",
  page: "/images/free-build/page-book-call.webp", calc: "/images/free-build/tool-roi-calculator.webp", guide: W + "p-check-chatgpt.webp", report: W + "a-how-many-follow-up-emails.webp",
};
const SAY: Record<string, string> = { reply: "Answers the emails that come back. This one is Penn, our AI." };

export default function TeamJobs() {
  const [id, setId] = useState("animate"), j = JOBS.find((x) => x.id === id)!, pic = SHOW[id], film = pic.startsWith("film:"), wide = !film && !/\/p-|\/(valid|credit|circle|in-real)/.test(pic);
  return (
    <Scene room="ink" className="teamB" label="Thirty jobs">
      <div className="k-in teamB-in">
        <div className="teamB-head">
          <h2 className="k-h2">Thirty jobs. You hire nobody.</h2>
          <p className="k-p">Three people run it and AI does most of the drafting. Press a job to see it done.</p>
        </div>
        <ul className="teamB-jobs">{JOBS.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === id} aria-controls="teamB-show" onClick={() => setId(x.id)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setId(x.id); }}>{x.name}</button></li>)}</ul>
        <div className="teamB-show" id="teamB-show" aria-live="polite">
          <div className="k-swap" key={id}>
            <figure className={`teamB-pic ${wide ? "is-wide" : ""}`} style={css({ "--i": 0 })}>{film ? <Film src={W + pic.slice(5)} label={`${j.name}: one of our films`} /> : <img src={pic} alt={`${j.name}: a piece of our own work`} />}</figure>
            <h3 className="k-h3">{j.name}</h3>
            <p>{SAY[id] ?? j.does}</p>
            {j.real && <p className="teamB-real">{j.real}</p>}
          </div>
        </div>
      </div>
    </Scene>
  );
}
