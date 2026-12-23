"use client";

import { useEffect, useRef, useState } from "react";
import c from "./tools.module.css";

const HOME = "https://bleedai-tools.vercel.app";

/** The tool runs on its own address and tells this page how tall it is. A paper sheet holds its place until it is there. */
export default function ToolFrame({ app, name }: { app: string; name: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [h, setH] = useState(640);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const f = (e: MessageEvent) => { if (e.origin === HOME && e.source === ref.current?.contentWindow && e.data?.type === "iframeResize" && +e.data.height > 200) { setH(Math.min(+e.data.height, 6000)); setReady(true); } };
    window.addEventListener("message", f);
    // The frame can be done before this script runs, so it is shown after a few seconds whatever it reported.
    const t = window.setTimeout(() => setReady(true), 9000);
    return () => { window.removeEventListener("message", f); window.clearTimeout(t); };
  }, []);
  return (
    <>
      <div className={`${c.stage} ${ready ? c.ready : ""}`} style={{ height: h }}>
        <div className={c.wait}>
          <p>{name}</p>
          <span>Opening the tool</span>
          <div aria-hidden="true"><i /><i /><i /><b /></div>
        </div>
        <iframe ref={ref} className={c.frame} src={`${HOME}/${app}`} title={name} loading="eager" referrerPolicy="no-referrer-when-downgrade" onLoad={() => setReady(true)} />
      </div>
      <p className={c.alt}>Not showing? <a className="pp-link" href={`${HOME}/${app}`} target="_blank" rel="noopener noreferrer">Open it in a new tab</a></p>
    </>
  );
}
