"use client";
/**
 * The exit card (Taha's ask): offers to email what they have already seen. Once per visit, only after the names were shown, never on the first screen.
 * Laptop: when the mouse leaves through the top. Phone: after a quiet minute, never when somebody comes back to the tab (we tell them to go and ask the assistants).
 */
import { useEffect, useRef, useState } from "react";
import type { BuildId } from "@/lib/free-build";
import { mailOk, sendBuild } from "./send";

const ONCE = "showcase-exit";
export default function ExitCard({ armed, host, note, build, page }: { armed: boolean; host: string; note: string[]; build: BuildId; page: string }) {
  const box = useRef<HTMLDialogElement>(null), h2 = useRef<HTMLHeadingElement>(null), from = useRef<Element | null>(null), [email, setEmail] = useState(""), [state, setState] = useState<"" | "bad" | "sending" | "failed" | "sent" | "preview">("");
  useEffect(() => {
    if (!armed) return;
    try { if (sessionStorage.getItem(ONCE)) return; } catch { /* private window */ }
    let t: ReturnType<typeof setTimeout>, off = false;
    const show = () => {
      if (off || document.querySelector("dialog[open]")) return;
      const a = document.activeElement; if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) return; // never while somebody types
      if ([...document.querySelectorAll<HTMLInputElement>(".sc-send input")].some((i) => i.value.trim())) return; // half a form is filled in: leave them to it
      off = true; from.current = a; try { sessionStorage.setItem(ONCE, "1"); } catch { /* fine */ }
      box.current?.showModal();
    };
    const out = (e: MouseEvent) => { if (!e.relatedTarget && e.clientY <= 0) show(); };
    const touch = window.matchMedia("(hover:none)").matches, again = () => { clearTimeout(t); if (touch) t = setTimeout(() => { if (!document.hidden) show(); }, 60e3); };
    document.addEventListener("mouseout", out); again();
    for (const k of ["touchstart", "scroll", "keydown", "visibilitychange"]) document.addEventListener(k, again, { passive: true });
    return () => { off = true; clearTimeout(t); document.removeEventListener("mouseout", out); for (const k of ["touchstart", "scroll", "keydown", "visibilitychange"]) document.removeEventListener(k, again); };
  }, [armed]);
  const send = async (e: React.FormEvent) => {
    e.preventDefault(); if (state === "sending") return;
    if (!mailOk(email)) { setState("bad"); return; }
    setState("sending");
    const r = await sendBuild({ name: "", email, website: host, build, note: ["EXIT CARD: asked for a copy of what they have seen so far, nothing else. Send that one email.", ...note], page });
    setState(r);
    if (r !== "failed") setTimeout(() => h2.current?.focus(), 30);
  };
  const done = state === "sent" || state === "preview";
  return (
    <dialog ref={box} className="k sc-exit" aria-labelledby="sc-exit-h" onClose={() => (from.current as HTMLElement | null)?.focus?.({ preventScroll: true })} onMouseDown={(e) => e.target === box.current && box.current?.close()}>
      <div>
        <h2 id="sc-exit-h" ref={h2} tabIndex={-1}>{done ? "It's on its way to you." : "Want a copy of this?"}</h2>
        {done ? (
          <><p>{state === "preview" ? "Preview site: nothing was sent." : `A person sends it within one working day, to ${email.trim()}.`}</p><button type="button" className="k-btn is-ink" onClick={() => box.current?.close()}>Back to the table</button></>
        ) : (
          <form onSubmit={send} noValidate>
            <p>We&rsquo;ll email you what you&rsquo;ve seen so far about {host}. One email, that&rsquo;s it.</p>
            <label htmlFor="sc-exit-e">Your email</label>
            <input id="sc-exit-e" className="sc-field" type="email" autoComplete="email" maxLength={200} value={email} onChange={(e) => { setEmail(e.target.value); if (state === "bad") setState(""); }} aria-invalid={state === "bad"} aria-describedby={state === "bad" || state === "failed" ? "sc-exit-b" : undefined} />
            {(state === "bad" || state === "failed") && <p id="sc-exit-b" role="alert" className="sc-bad">{state === "bad" ? "An email we can send it to." : "That didn't reach us. Check your connection and press it again."}</p>}
            <p className="sc-exit-b"><button type="submit" className="k-btn" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Email me a copy"}</button><button type="button" className="k-link" onClick={() => box.current?.close()}>No thanks</button></p>
          </form>
        )}
      </div>
    </dialog>
  );
}
