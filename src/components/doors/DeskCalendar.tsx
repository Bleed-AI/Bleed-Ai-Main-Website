"use client";

import { useEffect, useRef, useState } from "react";
import c from "./DeskCalendar.module.css";
import { PaperMonth, Rings } from "./MonthPad";

const SRC = "https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial?embed_domain=bleedai.com&embed_type=Inline&text_color=000000&primary_color=b1130f&hide_gdpr_banner=1";
const OPEN = SRC.split("?")[0];

/** The booking calendar in a ring-bound frame. The paper month shows until the real one reports that it has drawn itself. */
export default function DeskCalendar() {
  const [height, setHeight] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let settle = 0;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com" || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { event?: string; payload?: { height?: string } };
      if (typeof d?.event !== "string" || !d.event.startsWith("calendly.")) return;
      if (d.event === "calendly.event_type_viewed") setReady(true);
      if (d.event !== "calendly.page_height") return;
      const h = parseInt(d.payload?.height ?? "", 10);
      if (!(h > 300 && h < 4000)) return;
      // It reports a few heights in a row while it redraws: take the last one.
      window.clearTimeout(settle);
      settle = window.setTimeout(() => { setHeight(h); setReady(true); }, 220);
    };
    window.addEventListener("message", onMessage);
    // On a slow line the paper month stays and points to the new tab. The frame is shown in the end whatever it reported.
    const s = window.setTimeout(() => setSlow(true), 8000), t = window.setTimeout(() => setReady(true), 20000);
    return () => { window.removeEventListener("message", onMessage); window.clearTimeout(s); window.clearTimeout(t); window.clearTimeout(settle); };
  }, []);

  return (
    <div className={c.desk} id="calendar">
      <Rings />
      <div className={`${c.sheet} ${ready ? c.ready : ""}`} style={height ? { height } : undefined}>
        <div className={c.under}>
          <PaperMonth />
          <p className={c.wait}>{slow ? <>This is taking long. <a href={OPEN} target="_blank" rel="noopener noreferrer" className="pp-link">Open the calendar in a new tab</a></> : "Opening Taha's calendar"}</p>
        </div>
        <iframe ref={frame} src={SRC} width="100%" height="700" title="Schedule a call" className={c.frame} />
      </div>
      <p className={c.out}>Calendar not showing? <a href={OPEN} target="_blank" rel="noopener noreferrer" className="pp-link">Open it in a new tab</a> or email contact@bleedai.com with two times that suit you.</p>
    </div>
  );
}
