"use client";
import { useEffect, useRef, useState } from "react";
import { Scene } from "../kit/kit";
import { Pen, Preview, Tick, WAITING } from "./pieces";
import "./pieces.css";
import "./A.css";

/** YES OR NO. The approval screen of our client app, working. Approve and the next piece comes up; ask for a change and you get a second version.
 *  Rebuilt from campaign-master apps/client-app (menu: navGroups, page: wDetail, change box: "What should change?"). Company and pieces are made up. */
const MENU: [string, string[]][] = [["", ["Home", "What we did"]], ["Live services", ["LinkedIn posts", "AI articles", "Outbound"]], ["Your data", ["Your to do’s", "Company"]]];
const ON = { post: "LinkedIn posts", article: "AI articles", emails: "Outbound" } as const;
type Step = "look" | "ask" | "making" | "yes";
export default function PartApprove() {
  const [n, setN] = useState(0), [step, setStep] = useState<Step>("look"), [v2, setV2] = useState(false), t = useRef<ReturnType<typeof setTimeout>>(undefined), title = useRef<HTMLHeadingElement | null>(null);
  useEffect(() => () => clearTimeout(t.current), []);
  const p = WAITING[n], left = WAITING.length - n;
  const later = (ms: number, f: () => void) => { clearTimeout(t.current); t.current = setTimeout(f, ms); };
  const approve = () => { setStep("yes"); later(900, () => { setN(n + 1); setV2(false); setStep("look"); title.current?.focus({ preventScroll: true }); }); };
  const change = () => { setStep("making"); later(1100, () => { setV2(true); setStep("look"); }); };
  return (
    <Scene room="paperroom" className="partA" label="Your part">
      <div className="k-in">
        <div className="partA-top"><h2 className="k-h2">Your part is a yes.</h2><p className="k-p">No post, film or article goes out without it. <br />Go on, try it.</p></div>
        <div className="partA-table">
          <i className="k-red k-slide" aria-hidden="true" />
          <div className="partA-win k-win k-lay" role="group" aria-label="The approval screen of our client app. Example">
            <div className="partA-side" aria-hidden="true">
              <p className="partA-co"><i>H</i><span><b>Harrow Lane Staffing</b><small>Example</small></span></p>
              {MENU.map(([g, items]) => <div key={g}>{g && <small>{g}</small>}{items.map((x) => <span key={x} className={p && ON[p.id] === x ? "is-on" : ""}>{x}{x === "Your to do’s" && left > 0 && <em>{left}</em>}</span>)}</div>)}
              <p className="partA-penn"><img src="/images/penn/face-happy.webp" alt="" width={40} height={40} /><span><b>Ask Penn</b><small>Your AI assistant</small></span></p>
            </div>
            <div className="partA-main">
              <div className="partA-scroll">
                {p ? (
                  <div className="partA-page k-swap" key={p.id}>
                    <p className="partA-meta"><span className="partA-ex">Example</span><span>{p.kind}</span><span className={step === "yes" ? "is-ok" : "is-you"}>{step === "yes" ? "Approved" : "Needs your OK"}</span><span>{p.when}</span></p>
                    <h3 ref={title} tabIndex={-1}>{p.title}</h3>
                    <div className="partA-cols">
                      <div className="k-swap" key={String(v2)}><Preview p={p} v2={v2} /></div>
                      <div className="partA-notes">
                        {v2 && <p className="partA-v2 k-swap"><b>Version 2</b>Made shorter, as you asked.</p>}
                        <b>What we checked</b>
                        <ul>{p.checks.map((c) => <li key={c}><Tick />{c}</li>)}</ul>
                        {left > 1 && <div className="partA-next"><b>Also waiting</b>{WAITING.slice(n + 1).map((x) => <p key={x.id}><span>{x.title}</span><small>{x.kind}</small></p>)}</div>}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="partA-done k-swap"><Tick s={44} /><h3 ref={title} tabIndex={-1}>Nothing waiting for your OK</h3><p>That was your part this week. We do the rest.</p><ul>{WAITING.map((x) => <li key={x.id}><b>{x.title}</b><span>{x.done}</span></li>)}</ul><button type="button" className="partA-btn" onClick={() => { setN(0); setStep("look"); }}>Show me again</button></div>
                )}
              </div>
              {p && (
                <div className="partA-bar">
                  {step === "ask" ? (
                    <div className="partA-ask k-swap"><p><b>What should change?</b><span>Say it the way you would to a colleague.</span></p><div><button type="button" className="partA-chip" onClick={change}>Make it shorter</button><button type="button" className="partA-btn is-plain" onClick={() => setStep("look")}>Cancel</button></div></div>
                  ) : (
                    <>
                      <p aria-live="polite">{step === "yes" ? p.done : step === "making" ? "Sent. Your change is being made." : `${n + 1} of ${WAITING.length} waiting for you`}</p>
                      <div><button type="button" className="partA-btn" disabled={step !== "look" || v2} onClick={() => setStep("ask")}><Pen />Ask for a change</button><button type="button" className="partA-btn is-yes" aria-disabled={step !== "look"} onClick={() => step === "look" && approve()}><Tick />{step === "yes" ? "Approved" : "Approve"}</button></div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Scene>
  );
}
