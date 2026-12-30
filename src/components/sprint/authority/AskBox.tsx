"use client";
import { useState } from "react";
import { Arrow } from "@/components/paper/Pieces";

/** The ask. What they type travels to the free build form with the LinkedIn choice picked (the text goes after the #, so it never reaches a server log). */
export const ASK_HREF = "/free-build/?build=linkedin";

export default function AskBox() {
  const [v, setV] = useState("");
  return (
    <form
      className="sa-ask" action="/free-build/" method="get"
      onSubmit={(e) => { e.preventDefault(); const n = v.trim(); window.location.href = n ? `${ASK_HREF}#q=${encodeURIComponent(n)}` : ASK_HREF; }}
    >
      <input type="hidden" name="want" value="linkedin" />
      <label htmlFor="sa-note">Everyone in my market thinks</label>
      <textarea id="sa-note" name="note" rows={3} maxLength={600} value={v} onChange={(e) => setV(e.target.value)} placeholder="a longer email gets more replies. It doesn't." />
      <button type="submit" className="pp-btn is-ink" data-penn-cta="">Make it a post, free<Arrow /></button>
    </form>
  );
}
