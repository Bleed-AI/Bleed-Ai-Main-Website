"use client";

import { useEffect, useState } from 'react';
import type { TocItem } from '@/lib/blog';

interface Props {
  items: TocItem[];
}

// Paper theme: styles live in app/blog/_paper/paper-sub.css (.ps-toc). Used only by the blog post page.
export default function BlogToc({ items }: Props) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (items.length === 0) return;

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="ps-toc">
      <div className="ps-toc-t">On this page</div>
      <ul>
        {items.map((item) => (
          <li key={item.id} style={{ paddingLeft: item.level === 3 ? '1rem' : 0 }}>
            <a href={`#${item.id}`} className={activeId === item.id ? 'on' : undefined}>
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
