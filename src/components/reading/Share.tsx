"use client";

import { useState } from 'react';
import c from './reading.module.css';

/** Three plain links and a copy button. Nothing loads from anybody else until a link is pressed. */
export default function Share({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ['X', `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ['Email', `mailto:?subject=${t}&body=${u}`],
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // The browser said no. The address bar still works.
    }
  };
  return (
    <div className={c.share}>
      <p>Send this to somebody</p>
      <ul>
        {links.map(([name, href]) => (
          <li key={name}><a href={href} {...(name === 'Email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{name}</a></li>
        ))}
        <li className={c.needsJs}><button type="button" onClick={copy}>{copied ? 'Link copied' : 'Copy the link'}</button></li>
      </ul>
      <span className="sr-only" aria-live="polite">{copied ? 'Link copied' : ''}</span>
    </div>
  );
}
