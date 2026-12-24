"use client";

import { useState } from "react";

/** "Let's stay in touch". Posts to the same Google Apps Script sheet the blog's EmailSubscribe uses (src/components/EmailSubscribe.tsx),
 *  with the source tagged as this page. That component is styled for the blog layout only, so this one reuses its endpoint, not its markup. */
const WEBHOOK = "https://script.google.com/macros/s/AKfycby_WJm2RihnWgt8dHP3YQrO3nBvlFoEbfaq2eyzbfZBFUgkU5VGiOvvDMARr-wIkYba/exec";

export default function EmailSignup() {
  const [email, setEmail] = useState(""), [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || state === "busy") return;
    setState("busy");
    try {
      await fetch(WEBHOOK, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ email, blogTitle: "Shortlisted page signup", sourceUrl: window.location.href }) });
      setState("ok"); setEmail("");
    } catch { setState("err"); }
  };
  return (
    <div className="gl-news">
      <h3>Let&apos;s stay in touch</h3>
      <p>One email when we publish something new about getting recommended by AI. No spam.</p>
      {state === "ok" ? <p className="gl-ok" role="status">Thanks, you&apos;re on the list.</p> : (
        <form onSubmit={submit}>
          <input type="email" required name="email" aria-label="Email address" className="pp-input" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" className="pp-btn is-small" disabled={state === "busy"}>{state === "busy" ? "Sending" : "Keep me posted"}</button>
        </form>
      )}
      {state === "err" && <p className="gl-err" role="alert">That did not go through. Try again in a moment.</p>}
    </div>
  );
}
