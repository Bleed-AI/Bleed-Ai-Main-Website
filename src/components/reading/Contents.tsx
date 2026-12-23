"use client";

import { useEffect, useRef, useState } from 'react';
import type { TocItem } from '@/lib/blog';
import c from './reading.module.css';

/**
 * The contents list. Beside the text on a wide screen, where a red bookmark moves to the part being read; one line that
 * opens on a phone. Also draws the thin line under the header that shows how far along the reader is.
 * Without JavaScript both lists are plain links.
 */
export default function Contents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState('');
  const bar = useRef<HTMLSpanElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const fold = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const text = document.getElementById('article-text');
    let frame = 0;
    const read = () => {
      frame = 0;
      let now = '';
      for (const item of items) {
        const h = document.getElementById(item.id);
        if (h && h.getBoundingClientRect().top < 150) now = item.id;
      }
      setActive(now);
      if (text && bar.current) {
        const box = text.getBoundingClientRect();
        const done = (innerHeight * 0.4 - box.top) / Math.max(1, box.height - innerHeight * 0.6);
        bar.current.style.transform = `scaleX(${Math.max(0, Math.min(1, done)).toFixed(4)})`;
      }
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => { removeEventListener('scroll', ask); removeEventListener('resize', ask); cancelAnimationFrame(frame); };
  }, [items]);

  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>('[aria-current]');
    if (!mark.current || !list.current) return;
    mark.current.style.opacity = link ? '1' : '0';
    if (!link) return;
    mark.current.style.transform = `translateY(${link.offsetTop + 5}px)`;
    const box = list.current.parentElement!;
    if (link.offsetTop < box.scrollTop + 40 || link.offsetTop > box.scrollTop + box.clientHeight - 60) box.scrollTop = link.offsetTop - box.clientHeight / 2;
  }, [active]);

  if (!items.length) return null;

  // A sub-part is listed while its own part is being read.
  let parent = '';
  const owner = new Map(items.map((i) => { if (i.level === 2) parent = i.id; return [i.id, parent] as const; }));
  const links = (current: boolean) =>
    items.map((i) => (
      <li key={i.id} data-sub={i.level === 3 ? '' : undefined} data-open={owner.get(i.id) === owner.get(active) ? '' : undefined}>
        <a href={`#${i.id}`} aria-current={current && i.id === active ? 'location' : undefined}>{i.text}</a>
      </li>
    ));

  return (
    <>
      <span className={c.progress} aria-hidden="true"><span ref={bar} /></span>
      <nav aria-label="In this article" className={c.side}>
        <p>In this article</p>
        <div className={c.sideScroll}>
          <ol ref={list}><span ref={mark} className={c.bookmark} aria-hidden="true" />{links(true)}</ol>
        </div>
      </nav>
      <details ref={fold} className={c.fold}>
        <summary>In this article<span>{items.filter((i) => i.level === 2).length} parts</span></summary>
        <ol onClick={() => { if (fold.current) fold.current.open = false; }}>{links(false)}</ol>
      </details>
    </>
  );
}
