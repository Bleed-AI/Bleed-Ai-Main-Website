"use client";

import { useEffect, useState, type ReactNode } from "react";

/** The 20-service builder, closed by default. It opens on click, or when the link carries #builder or a plan to load.
 *  The builder stays in the page HTML (hidden) so its text is still there for crawlers and for JS-off readers. */
export default function BuilderToggle({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (window.location.hash === "#builder" || q.get("slots")) {
      setOpen(true);
      window.setTimeout(() => document.getElementById("builder")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
    const onHash = () => {
      if (window.location.hash === "#builder") {
        setOpen(true);
        window.setTimeout(() => document.getElementById("builder")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <>
      <section className="sec" id="build-toggle">
        <div className="sec-inner">
          <button type="button" className="pr-toggle" aria-expanded={open} aria-controls="builder-wrap" onClick={() => setOpen((v) => !v)}>
            <span>{open ? "Close the builder" : "Build your own from 20 services"}</span>
            <span aria-hidden="true" className="pr-toggle-mark">
              {open ? "\u2212" : "+"}
            </span>
          </button>
        </div>
      </section>
      <div id="builder-wrap" hidden={!open}>
        {children}
      </div>
    </>
  );
}
