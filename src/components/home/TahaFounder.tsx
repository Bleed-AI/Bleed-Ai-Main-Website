import Ph from "@/components/home/Ph";

/** "Hi, I'm Taha." Copied as is from Taha's homepage preview (site-paper-2026-12-23), HomeFounder.tsx. */
export default function TahaFounder() {
  return (
    <section id="founder" className="pp-sec">
      <div className="pp-in hm-founder">
        <figure className="pp-frame rv" style={{ "--rot": "-1.4deg" } as React.CSSProperties}>
          <span className="pp-tape is-left" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/taha-anwar-desk-640.webp" alt="Taha Anwar, Founder of BleedAI" width={640} height={854} loading="lazy" style={{ background: "#2B2725 url(data:image/webp;base64,UklGRv4AAABXRUJQVlA4IPIAAADwBQCdASoYACAAPu1ur1IppiQiqAgBMB2JZQDNwmwHXhqSKSb2JevVCEw0YoTx6k/uHm85UasXsAD++ui16YFkJgjo2j3V14hbFm6BTz3wXOcZJR/cplw9An0r490bszkrhBPC+Kq70ltVPq4Kv+fbAQclg/bDK8iyg/F5J+3Jiy50ZJuhSaJtmP8k4mrEdBv0T3aB8ObBcKJUe9UugLgxnMdVjROBX9pys+77EYBJRmUt1OvOaSaInCpOJiOqUxrsw5jjwn2bwISz4qo/E3uNBAL5wcNf266hxgpaS+xbXMXop+kS6Y43ofig1zx7e+wAAA==) center / cover" }} />
        </figure>
        <div className="rv" style={{ "--d": "90ms" } as React.CSSProperties}>
          <h2 className="pp-h2">Hi, I&apos;m Taha.</h2>
          <p className="hm-lead">I&apos;m an engineer. Before BleedAI I built AI systems and taught them to more than a million students.</p>
          <p className="pp-sub"><Ph full="I run marketing the same way I built those: make one thing properly, then measure what it does. When you book a call, you talk to me." short="When you book a call, you talk to me." /></p>
          {/* The LinkedIn button is our original preview's (class and icon from the old HomeFounder), not Taha's text link. */}
          <a className="founder-linkedin founder-li-inline" href="https://www.linkedin.com/in/taha-outbound" target="_blank" rel="noopener noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
            </svg>
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
