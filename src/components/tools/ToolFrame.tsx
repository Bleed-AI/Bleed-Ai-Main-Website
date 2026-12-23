"use client";

import { useEffect, useRef, useState } from "react";
import c from "./tools.module.css";

const HOME = "https://bleedai-tools.vercel.app";

/** The tool runs on its own address and tells this page how tall it is. */
export default function ToolFrame({ app, name }: { app: string; name: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [h, setH] = useState(640);
  useEffect(() => {
    const f = (e: MessageEvent) => { if (e.origin === HOME && e.source === ref.current?.contentWindow && e.data?.type === "iframeResize" && +e.data.height > 200) setH(Math.min(+e.data.height, 6000)); };
    window.addEventListener("message", f); return () => window.removeEventListener("message", f);
  }, []);
  return (
    <>
      <iframe ref={ref} className={c.frame} style={{ height: h }} src={`${HOME}/${app}`} title={name} loading="eager" referrerPolicy="no-referrer-when-downgrade" />
      <p className={c.alt}>Not showing? <a className="pp-link" href={`${HOME}/${app}`} target="_blank" rel="noopener noreferrer">Open it in a new tab</a></p>
    </>
  );
}
