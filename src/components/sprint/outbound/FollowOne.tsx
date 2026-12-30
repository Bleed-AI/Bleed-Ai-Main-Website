"use client";
import { useState } from "react";
import { COMPANIES } from "./data";
import { useSeen } from "./useSeen";

/**
 * Showpiece one. Three companies go in, one is thrown out with the reason. Pick either of the other two and its email is built
 * in front of you, each line tied by a thread to the fact it came from. Cut a thread and that line turns into the one everybody sends.
 */
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export default function FollowOne() {
  const { ref, seen } = useSeen<HTMLDivElement>(0.3);
  const [id, setId] = useState("brindle");
  const [cut, setCut] = useState<Record<string, boolean>>({});
  const c = COMPANIES.find((x) => x.id === id)!;
  const facts = c.facts ?? [];
  const isCut = (i: number) => !!cut[`${id}${i}`];
  const gone = facts.filter((_, i) => isCut(i)).length;
  const setAll = (v: boolean) => setCut((p) => ({ ...p, ...Object.fromEntries(facts.map((_, i) => [`${id}${i}`, v])) }));
  const count = facts.reduce((n, f, i) => n + words(isCut(i) ? f.dull : f.line), 0);

  return (
    <div ref={ref} className={`ox-follow ${seen ? "on" : ""}`}>
      <div className="ox-three" role="group" aria-label="Three example companies">
        {COMPANIES.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`ox-co ${x.out ? "is-out" : ""} ${x.id === id ? "is-on" : ""}`}>
            <b>{x.name}</b>
            <span>{x.what}</span>
            <span>{x.place}</span>
            <strong>{x.bait}</strong>
            {x.out ? <i className="pp-stamp">Thrown out</i> : <em>{x.id === id ? "You're reading this one" : "Read this one's email"}</em>}
          </button>
        ))}
      </div>

      <div className="ox-board">
        {c.out ? (
          <div className="ox-why" key="out">
            <div className="ox-ad">
              <small>One of the 22 ads</small>
              <b>Warehouse associate, Dayton</b>
              <p>Full time, days and nights. Start as soon as this week.</p>
              <p><mark>Posted by a staffing agency on behalf of Gantry Street Logistics.</mark></p>
            </div>
            <div>
              <h3>On a spreadsheet, this is the best of the three.</h3>
              <p>Most open jobs, right size, right town. A filter puts it at the top.</p>
              <p>Then we read the ads. Another staffing agency placed all 22. They already buy this from somebody, so <strong>nobody there gets an email from you.</strong></p>
              <button type="button" className="ox-textbtn" onClick={() => setId("brindle")}>Back to one that fits</button>
            </div>
          </div>
        ) : (
          <div className="ox-mail" key={id}>
            <div className="ox-paper" aria-hidden="true" />
            <div className="ox-mailhead">
              <p className="ox-colhead">What we found</p>
              <div className="ox-to"><span>To <b>{gone === facts.length ? "info@" : c.to}</b></span><span>Subject <b>{gone === facts.length ? "Quick question" : c.subject}</b></span></div>
            </div>
            {facts.map((f, i) => (
              <div key={f.tag} className={`ox-row ${isCut(i) ? "is-cut" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <button type="button" className="ox-fact" aria-pressed={!isCut(i)} onClick={() => setCut((p) => ({ ...p, [`${id}${i}`]: !p[`${id}${i}`] }))}>
                  <span className="ox-tag">{f.tag}</span>
                  <span className="ox-ftext">{f.fact}</span>
                  <span className="ox-from">{f.from}</span>
                  <span className="ox-snip">{isCut(i) ? "Tie" : "Cut"}</span>
                </button>
                <svg className="ox-thread" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
                  <path className="t" d={["M0 30C30 30 60 50 100 30", "M0 30C34 48 64 42 100 30", "M0 30C40 56 60 30 100 30", "M0 30C26 44 70 52 100 30", "M0 30C40 40 56 54 100 30"][i % 5]} />
                  <path className="a" d="M0 30C10 36 16 48 18 60" /><path className="b" d="M100 30C92 38 88 48 86 60" />
                </svg>
                <p className="ox-line" key={isCut(i) ? "dull" : "real"}>{isCut(i) ? f.dull : f.line}</p>
              </div>
            ))}
            <div className="ox-mailfoot">
              <div className="ox-verdict" role="status">
                {gone === 0 && <><b>Five threads, one email.</b> Cut one and see what that line turns into.</>}
                {gone > 0 && gone < facts.length && <><b>{gone} of 5 cut.</b> That part now fits any company on earth.</>}
                {gone === facts.length && <><b>All five cut.</b> You deleted this one this morning.</>}
              </div>
              <div className="ox-sign">
                <span>Sam<small>Not for you? Say so and I&rsquo;ll stop.</small></span>
                <span className="ox-count">{count + 9} words{gone === 0 ? ", short on purpose" : ""}</span>
              </div>
              <button type="button" className="pp-btn is-small is-plain ox-all" onClick={() => setAll(gone !== facts.length)}>{gone === facts.length ? "Tie them all back" : "Cut all five"}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
