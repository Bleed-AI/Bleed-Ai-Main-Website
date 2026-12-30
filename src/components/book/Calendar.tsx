"use client";

import { useEffect, useRef, useState } from "react";
import { withBooked } from "@/components/plan-builder/booked";

/** Taha's calendar. A paper calendar stands in its place until the real one has loaded, and in the last days of a month it opens on the next one. */
export default function Calendar({ src }: { src: string }) {
  const [url, setUrl] = useState("");
  const [ready, setReady] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    const d = new Date(), last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), n = new Date(d.getFullYear(), d.getMonth() + 1, 1);
    setUrl(withBooked(last - d.getDate() < 4 ? `${src}&month=${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}` : src));   // from the pricing page it knows their name, email and plan
    const cut = setTimeout(() => setReady(true), 9000); // never hide a slow calendar for good
    return () => { clearTimeout(cut); clearTimeout(t.current); };
  }, [src]);
  return (
    <div className={`bk-cal ${ready ? "is-ready" : ""}`}>
      <div className="bk-wait" role="status">{!ready && <><b>Getting Taha&apos;s free times</b><span aria-hidden="true">{Array.from({ length: 35 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 7) * 60 + Math.floor(i / 7) * 90}ms` }} />)}</span></>}</div>
      {url && <iframe src={url} title="Pick a time with Taha" onLoad={() => { t.current = setTimeout(() => setReady(true), 1400); }} />}
      <noscript><a className="pp-link" href={src}>Open the calendar</a></noscript>
    </div>
  );
}
