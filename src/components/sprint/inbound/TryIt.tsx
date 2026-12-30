"use client";

// The showpiece. Left: a calculator on a made-up firm's site, working. Right: that firm's inbox, where the lead
// carries the visitor's own numbers and the first reply is written from them. Plain inputs, no <form>: nothing
// is sent, saved or handed to analytics.

import { useEffect, useMemo, useRef, useState } from "react";
import { Section, SectionHead } from "@/components/paper";
import { DOORS, TARGET, firstReply, madeUpEmail, money, parseMoney, short, useLead, type Bit } from "./lead";
import { SlipEdge, calm, useSeen } from "./ui";

const len = (b: Bit) => (typeof b === "string" ? b.length : b.mark.length);

/** The reply. It types itself once when a lead lands, and simply follows the numbers after that. */
function Reply({ bits, run }: { bits: Bit[]; run: number }) {
  const total = useMemo(() => bits.reduce((n, b) => n + len(b), 0), [bits]);
  const [shown, setShown] = useState<number | null>(() => (run > 0 && !calm() ? 0 : null)); // null = all of it
  useEffect(() => {
    if (run === 0 || calm()) return;
    let n = -60; // the slip lands first, then the reply starts
    const id = setInterval(() => {
      n += 5;
      if (n >= 900) { clearInterval(id); setShown(null); } else setShown(Math.max(0, n));
    }, 24);
    return () => clearInterval(id);
  }, [run]);
  let left = shown === null ? Infinity : shown;
  return (
    <p className="ib-reply-t">
      {bits.map((b, i) => {
        const text = typeof b === "string" ? b : b.mark;
        const cut = text.slice(0, Math.max(0, left));
        left -= text.length;
        if (!cut) return null;
        return typeof b === "string" ? <span key={i}>{cut}</span> : <mark key={i} className="pp-mark">{cut}</mark>;
      })}
      {shown !== null && shown < total && <i className="ib-caret" aria-hidden="true" />}
    </p>
  );
}

export default function TryIt() {
  const l = useLead();
  const reply = firstReply(l);
  const inbox = useRef<HTMLDivElement>(null);
  const { ref, seen } = useSeen<HTMLDivElement>(0.3);
  const [landed, setLanded] = useState(false);
  const back = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(back.current), []);
  const email = madeUpEmail(l.name, l.company);
  const pctNow = !l.sales ? 0 : Math.min(100, (l.days / 120) * 100);
  const pctGoal = (TARGET / 120) * 100;

  const send = () => {
    l.send();
    setLanded(true);
    clearTimeout(back.current);
    back.current = setTimeout(() => setLanded(false), 5000);
    if (window.innerWidth < 960) inbox.current?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
  };
  const who = [l.name, l.company].filter(Boolean).join(", ") || "Somebody who left no name";
  const subject = l.sales ? `${money(l.held)} with customers, paid after ${l.days} days` : "Sales left blank";

  return (
    <Section id="try" tone="paper" torn={false} className="ib-try">
      <SectionHead
        align="center"
        title="Be the visitor for a minute, then read what the company gets."
        sub="Northline is made up, a firm that gets invoices paid faster. The calculator works. It is an example of what we would build for you."
      />
      <div ref={ref} className={`ib-desk ${seen ? "is-seen" : ""}`}>
        {/* ---------- the company's website ---------- */}
        <div className="ib-side">
          <div className="ib-side-h">
            <b id="ib-door">You came from</b>
            <span className="ib-doors" role="radiogroup" aria-labelledby="ib-door">
              {DOORS.map((d) => <button key={d.id} type="button" role="radio" aria-checked={l.door === d.id} onClick={() => l.set({ door: d.id })}>{d.label}</button>)}
            </span>
          </div>
          <div className="pp-win ib-site">
            <div className="pp-win-bar"><i /><i /><i /><b>northline.example/late-payments</b><span className="pp-ex">Example, use your own numbers</span></div>
            <div className="ib-site-in">
              <p className="ib-site-h">How much of your money is sitting with your customers?</p>
              <div className="ib-two">
              <label className="ib-f">
                <span className="ib-f-row">What you invoice in a year</span>
                <span className="ib-dollar"><i aria-hidden="true">$</i>
                  <input
                    inputMode="decimal" onFocus={(e) => e.target.select()} autoComplete="off" spellCheck={false} maxLength={14} name="ib-a" value={l.salesText}
                    onChange={(e) => l.set({ salesText: e.target.value })}
                    onBlur={(e) => { const n = parseMoney(e.target.value); if (n) l.set({ salesText: Math.round(n).toLocaleString("en-US") }); }}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                  />
                </span>
              </label>
              <label className="ib-f">
                <span className="ib-f-row"><span>Days until you&apos;re paid</span><output>{l.days} days</output></span>
                <input type="range" className="ib-range" data-press="the days" min={10} max={120} value={l.days} style={{ "--v": `${((l.days - 10) / 110) * 100}%` } as React.CSSProperties} onChange={(e) => l.set({ days: +e.target.value })} aria-valuetext={`${l.days} days`} />
              </label>
              </div>
              <div className="ib-out" aria-live="polite">
                <div><b>{l.sales ? money(l.held) : "$0"}</b><span>{l.sales ? "is out there right now" : "Type a yearly amount, like 2.4m"}</span></div>
                <div><b>{l.sales ? money(l.back) : "$0"}</b><span>{l.sales && !l.back ? `to win back, you're already at ${TARGET} days or less` : `comes back if you're paid in ${TARGET} days`}</span></div>
                <div className="ib-bars" aria-hidden="true">
                  <i style={{ width: `${pctNow}%` }} /><i className="is-goal" style={{ width: `${Math.min(pctGoal, pctNow)}%` }} />
                </div>
              </div>
              <div className="ib-two">
                <label className="ib-f"><span>First name</span><input autoComplete="off" maxLength={40} onFocus={(e) => e.target.select()} name="ib-b" defaultValue={l.name} onChange={(e) => l.set({ name: e.target.value })} onKeyDown={(e) => e.key === "Enter" && send()} /></label>
                <label className="ib-f"><span>Company</span><input autoComplete="off" maxLength={40} onFocus={(e) => e.target.select()} name="ib-c" defaultValue={l.company} onChange={(e) => l.set({ company: e.target.value })} onKeyDown={(e) => e.key === "Enter" && send()} /></label>
              </div>
              <label className="ib-f"><span>Work email, made up for you</span><input className="is-made" readOnly tabIndex={-1} value={email} /></label>
              <button type="button" className="ib-go" onClick={send} data-press="send">{landed ? "Sent. Look at the inbox" : l.sends ? "Send it again" : "Send me the 30 day plan"}</button>
              <p className="ib-safe">
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 9h10v8H5zM7 9V6.4a3 3 0 0 1 6 0V9" /></svg>
                Any name will do. Nothing you type leaves your browser.
              </p>
            </div>
          </div>
        </div>

        {/* ---------- the company's inbox ---------- */}
        <div className="ib-side" ref={inbox} id="inbox">
          <div className="ib-side-h"><b>Their inbox</b><span className="pp-ex">Example, changes as you type</span></div>
          <div className="pp-win ib-mail">
            <div className="ib-row is-old">
              <b>Contact form</b><span>&ldquo;Hi, please send more info&rdquo;</span><time>Tue</time>
            </div>
            <div key={l.sends} className={`ib-lead ${l.sends ? "is-landing" : ""}`}>
              <SlipEdge />
              <div className="ib-row is-new">
                <b>{who}</b><span>{subject}</span><time>now</time>
              </div>
              <p className="ib-from-mail">{email}</p>
              <dl className="ib-facts">
                <div><dt>They typed</dt><dd>{l.sales ? `${short(l.sales)} a year` : "sales left blank"}, paid after {l.days} days</dd></div>
                <div><dt>Works out to</dt><dd>{l.sales ? <><b>{money(l.held)}</b> out, {l.back ? <><b>{money(l.back)}</b> to win back</> : "nothing to win back"}</> : "can't say yet"}</dd></div>
                <div>
                  <dt>Came from</dt>
                  <dd>{DOORS.find((d) => d.id === l.door)!.from}</dd>
                </div>
              </dl>
              <div className={`ib-reply is-${reply.verdict}`}>
                <div className="ib-reply-h"><b>First reply, written for them</b><em>{reply.label}</em></div>
                <Reply bits={reply.bits} run={l.sends} />
                <p className="ib-reply-n">You read it, change what you like and press send.</p>
              </div>
            </div>
          </div>
          <p className="ib-hint">{l.days > TARGET ? "Drag the days under 30 and read the reply again." : "Now drag the days past 30."}</p>
        </div>
      </div>
      <span className="sr-only" role="status">{l.sends > 0 ? `The lead landed in the example inbox: ${who}, ${subject}.` : ""}</span>
    </Section>
  );
}
