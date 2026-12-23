"use client";

import { useEffect, useRef, useState } from "react";
import c from "./LegalDoc.module.css";

type Item = { id: string; text: string };
const split = (t: string) => { const m = /^(\d+)\.\s(.*)$/.exec(t); return m ? { n: m[1], t: m[2] } : { n: "", t }; };

/** The contents list. It stays beside the text on a wide screen and folds into a bar on a phone. The section being read is marked. */
export default function Contents({ items }: { items: Item[] }) {
  const [at, setAt] = useState("");
  const fold = useRef<HTMLDetailsElement | null>(null);
  useEffect(() => {
    const heads = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    let raf = 0;
    const read = () => {
      raf = 0;
      let cur = "";
      for (const h of heads) if (h.getBoundingClientRect().top < 180) cur = h.id;
      if (heads.length && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = heads[heads.length - 1].id;
      setAt(cur);
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [items]);

  const list = (close?: boolean) => (
    <ol className={c.list}>
      {items.map((i) => {
        const s = split(i.text);
        return (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={at === i.id ? "true" : undefined} onClick={close ? () => { if (fold.current) fold.current.open = false; } : undefined}>
              <span className={c.ln}>{s.n}</span><span>{s.t}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
  const now = items.find((i) => i.id === at);
  return (
    <>
      <nav className={c.side} aria-label="Contents">{list()}</nav>
      <nav className={c.fold} aria-label="Contents">
        <details ref={fold}>
          <summary><span className={c.now}>{now ? now.text : "Contents"}</span></summary>
          {list(true)}
        </details>
      </nav>
    </>
  );
}
