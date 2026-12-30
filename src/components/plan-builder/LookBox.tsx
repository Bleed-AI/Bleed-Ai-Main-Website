"use client";

import { useEffect, useRef, useState } from "react";
import { GOALS, clean, type Plan } from "./math";

// OFF THE PAGE since 30 Dec 2026 (Taha: "get rid of the look at my company"). Kept for its rework; nothing imports it but ExitAsk.
/** Where the builder talks to: the small functions on services.bleedai.com (campaign-master apps/services-page/api). */
export const API = process.env.NEXT_PUBLIC_PLAN_API || "https://services.bleedai.com/api";
export type Look = { host: string; company: string; goal: string; plan: Plan; why: string; saw: string[] };

const STEPS = ["Opening your site", "Reading what you sell, and to whom", "Looking through your pages and articles", "Setting the bars"];
const SORRY = "We couldn't read that site just now. Pick a goal and move the bars yourself.";
const hostOf = (s: string) => { try { const h = new URL(/^https?:\/\//i.test(s.trim()) ? s.trim() : `https://${s.trim()}`).hostname.replace(/^www\./, ""); return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(h) ? h : ""; } catch { return ""; } };

/** One box: their website in, a ready plan out. */
export function LookBox({ onDone, onBusy, label = "Not sure? Put in your website and we'll pick for you." }: { onDone: (r: Look) => void; onBusy?: (b: boolean) => void; label?: string }) {
  const [v, setV] = useState("");
  const [step, setStep] = useState(-1);
  const [err, setErr] = useState("");
  const alive = useRef(true), stop = useRef<AbortController | null>(null);
  useEffect(() => { alive.current = true; return () => { alive.current = false; stop.current?.abort(); }; }, []);

  const go = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step >= 0) return;
    const host = hostOf(v);
    if (!host) { setErr("Type your website, like yourcompany.com"); return; }
    setErr(""); setStep(0); onBusy?.(true);
    const tick = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 2300);
    const c = new AbortController(); stop.current = c;
    const cut = setTimeout(() => c.abort(), 32000);
    try {
      const [r] = await Promise.all([
        fetch(`${API}/look`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ site: host }), signal: c.signal }),
        new Promise((ok) => setTimeout(ok, 3600)), // a remembered answer still shows what was done
      ]);
      const j = await r.json().catch(() => ({}));
      if (!alive.current) return;
      if (!r.ok || !j.plan || !Object.keys(clean(j.plan)).length || typeof j.host !== "string" || typeof j.why !== "string" || !Array.isArray(j.saw) || !j.saw.every((x: unknown) => typeof x === "string") || !GOALS.some((g) => g.id === j.goal)) throw new Error(j.error || SORRY);
      onDone(j as Look);
    } catch (x) {
      if (alive.current) setErr(x instanceof Error && x.name === "Error" && x.message ? x.message : SORRY);
    } finally { clearInterval(tick); clearTimeout(cut); if (alive.current) { setStep(-1); onBusy?.(false); } }
  };
  const busy = step >= 0;
  return (
    <form className={`pb-box${busy ? " is-busy" : ""}`} onSubmit={go} noValidate>
      <label>
        <span>{label}</span>
        <input className="pp-input" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder="yourcompany.com" value={v} maxLength={200} readOnly={busy} onChange={(e) => { setV(e.target.value); setErr(""); }} aria-invalid={!!err} />
      </label>
      <button type="submit" className="pp-btn is-ink" aria-disabled={busy}>{busy ? "Reading" : "Look at my company"}</button>
      <div className="pb-steps">
        {busy && <p className="pb-now" aria-hidden="true">{STEPS.map((s, i) => <i key={s} className={i < step ? "is-done" : i === step ? "is-now" : ""} />)}<span key={step}>{STEPS[step]}</span></p>}
        <p className="pb-sr" role="status">{busy ? `${STEPS[step]}. Step ${step + 1} of ${STEPS.length}.` : ""}</p>
        {err && <p className="pp-err" role="alert">{err}</p>}
      </div>
    </form>
  );
}
