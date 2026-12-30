"use client";
import { useCallback, useEffect, useRef, useState } from "react";
// The written answers live beside the function that hands them to the live Penn, so both always say the same.
import { ANSWERS, FIRST, bestTwo, bestWritten, byId } from "../../../../api/_penn-answers.mjs";
import type { Mood } from "./rig";

type Act = "none" | "free" | "call" | "price";
type Msg = { who: "you" | "penn"; text: string; act?: Act; next?: string[]; n: number };
const BTN: Record<Exclude<Act, "none">, { href: string; label: string }> = {
  free: { href: "/free-build/", label: "Get my free build" }, call: { href: "/book-call/", label: "15 minutes with Taha" }, price: { href: "/pricing/", label: "See the plans" },
};
const HELLO = "Hi, I’m Penn, BleedAI’s AI agent. Most days I answer people who write back to our emails. Right now I’m all yours.";
const PERSON = "That one deserves a person. Taha takes 15 minute calls. Or ask me about the price, the free build or how we work, I know those by heart.";
const ENOUGH = "You’ve asked good questions. Take the last step and talk to Taha.";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
let live = true; // false once the function says it is switched off, so nobody waits for it twice

/** The live answer, or null for any reason at all. */
async function fetchLive(text: string, past: Msg[]): Promise<{ answer: string; act: Act; mood: Mood } | null> {
  if (!live) return null;
  try {
    const r = await fetch("/api/penn-chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, history: past.slice(-6).map(({ who, text: t }) => ({ who, text: t })) }), signal: AbortSignal.timeout(15000) });
    if (r.status === 404) { live = false; return null; }
    const j = await r.json(); if (!j.ok) { if (j.reason === "off") live = false; return null; }
    return j;
  } catch { return null; }
}

export default function Chat({ first, name = "", onMood, onTalk, onClose, onHide }: { first?: string | null; name?: string; onMood: (m: Mood) => void; onTalk: (on: boolean) => void; onClose: () => void; onHide: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([{ who: "penn", text: name ? `Hello, ${name}. ${HELLO.replace(/^Hi, /, "")}` : HELLO, next: FIRST, n: 0 }]), [busy, setBusy] = useState(false), [typing, setTyping] = useState(""), [text, setText] = useState("");
  const list = useRef<HTMLDivElement>(null), field = useRef<HTMLTextAreaElement>(null), all = useRef(msgs), n = useRef(1), typed = useRef(0), run = useRef(0), at = useRef(false); all.current = msgs;
  const still = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const say = useCallback(async (m: Omit<Msg, "n" | "who">, mood: Mood) => {
    const mine = run.current; onMood(mood); onTalk(true); const w = m.text.split(" "); // a closed panel, or React mounting twice, ends the old answer
    if (!still) for (let i = 1; i < w.length; i++) { if (run.current !== mine) return; setTyping(w.slice(0, i).join(" ")); await wait(/[.?!,]$/.test(w[i - 1]) ? 95 : 32); }
    if (run.current !== mine) return; setTyping(""); setMsgs((x) => [...x, { ...m, who: "penn", n: n.current++ }]); onTalk(false); setBusy(false);
  }, [onMood, onTalk, still]);

  const ask = useCallback(async (raw: string, id?: string) => {
    const q = raw.replace(/\s+/g, " ").trim().slice(0, 400); if (q.length < 2 || at.current) return; const mine = run.current, over = () => run.current !== mine; at.current = true; setBusy(true); setText("");
    const past = all.current.filter((m) => m.n > 0); // the greeting can hold their company name: it stays in the browser
     setMsgs((x) => [...x, { who: "you", text: q, n: n.current++ }]); onMood("thinking");
    try {
      const w = id ? { answer: byId(id), score: 100 } : bestWritten(q);
      if (w.score >= 100 && w.answer) { await wait(still ? 0 : 750); if (over()) return; await say({ text: w.answer.a, act: w.answer.act as Act, next: w.answer.next }, w.answer.mood as Mood); return; }
      if (++typed.current > 25) { await wait(500); await say({ text: ENOUGH, act: "call" }, "proud"); return; }
      const [l] = await Promise.all([fetchLive(q, past), wait(still ? 0 : 900)]); if (over()) return; const near = w.answer, two = bestTwo(q);
      if (l) await say({ text: l.answer, act: l.act, next: (near && w.score >= 2 ? near.next : FIRST).slice(0, 2) }, l.mood);
      else if (two) await say({ text: `${two[0].a}\n\n${two[1].a}`, act: (two.find((x) => x.act !== "none")?.act ?? "none") as Act, next: [...two[0].next, ...two[1].next].filter((i) => !two.some((x) => x.id === i)).slice(0, 2) }, two[0].mood as Mood);
      else if (near && w.score >= 2) await say({ text: near.a, act: near.act as Act, next: near.next }, near.mood as Mood);
      else await say({ text: PERSON, act: "call", next: ["price", "free", "different"] }, "concerned");
    } finally { if (!over()) at.current = false; }
  }, [onMood, say, still]);

  useEffect(() => { onMood("waving"); const fine = matchMedia("(hover: hover) and (pointer: fine)").matches; if (fine) field.current?.focus({ preventScroll: true }); return () => { run.current++; at.current = false; setMsgs((x) => x.slice(0, 1)); setTyping(""); onTalk(false); }; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (first) { const a = byId(first); void ask(a ? a.q : first, a ? first : undefined); } }, [first, ask]);
  useEffect(() => { const e = list.current; if (!e) return; const q = [...e.querySelectorAll<HTMLElement>(".pmsg.is-you")].pop(); // keep the question in view above a long answer
    e.scrollTo({ top: Math.min(e.scrollHeight - e.clientHeight, q ? q.offsetTop - e.offsetTop - 14 : 0), behavior: still ? "auto" : "smooth" }); }, [msgs, typing, busy, still]);
  // a phone keyboard must not cover the box he types into
  useEffect(() => { const v = window.visualViewport, e = list.current?.closest<HTMLElement>(".pchat"); if (!v || !e) return; const f = () => e.style.setProperty("--kb", `${Math.max(0, innerHeight - v.height - v.offsetTop)}px`); f(); v.addEventListener("resize", f); v.addEventListener("scroll", f); return () => { v.removeEventListener("resize", f); v.removeEventListener("scroll", f); }; }, []);

  const last = msgs[msgs.length - 1], chips = !busy && last.who === "penn" ? (last.next ?? []).map((i) => ANSWERS.find((x) => x.id === i)!).filter((x) => x && !msgs.some((m) => m.who === "you" && m.text === x.q)) : [];
  return (
    <section className="pchat" role="dialog" aria-label="Ask Penn, BleedAI's AI agent" onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}>
      <header className="pchat-h">
        <div><b>Penn</b><span>BleedAI&apos;s AI agent</span></div>
        <button type="button" className="pchat-hide" onClick={onHide}>Send away</button>
        <button type="button" className="pchat-x" aria-label="Close the chat" onClick={onClose}><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
      </header>
      <div className="pchat-l" ref={list} tabIndex={0} role="log" aria-live="polite" aria-label="The conversation">
        {msgs.map((m) => <div key={m.n} className={`pmsg is-${m.who}`}><p>{m.text}</p>{m.act && m.act !== "none" && <a className="pmsg-b" href={BTN[m.act].href}>{BTN[m.act].label}<svg viewBox="0 0 24 14" aria-hidden="true"><path d="M1 7h21M16 1l6 6-6 6" /></svg></a>}</div>)}
        {typing ? <div className="pmsg is-penn" aria-hidden="true"><p>{typing}</p></div> : busy && <div className="pmsg is-penn is-dots" aria-label="Penn is thinking"><i /><i /><i /></div>}
        {chips.length > 0 && <div className="pchat-c">{chips.slice(0, 4).map((x) => <button key={x.id} type="button" onClick={() => ask(x.q, x.id)}>{x.q}</button>)}</div>}
      </div>
      <form className="pchat-f" onSubmit={(e) => { e.preventDefault(); void ask(text); }}>
        <textarea ref={field} rows={1} value={text} maxLength={400} placeholder="Ask him anything about us" aria-label="Your question" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void ask(text); } }} />
        <button type="submit" aria-label="Send" disabled={busy || text.trim().length < 2}><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 15.5V3M3.5 8.2L9 2.7l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      </form>
      <p className="pchat-s">Penn is AI and can be wrong. We don&apos;t save this chat.</p>
    </section>
  );
}
