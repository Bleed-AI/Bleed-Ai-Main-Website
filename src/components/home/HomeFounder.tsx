/** The person behind it, face to face. */
export default function HomeFounder(_props: { creds?: boolean; short?: boolean } = {}) {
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
          <p className="pp-sub">I run marketing the same way I built those: make one thing properly, measure what it does, keep what works, drop what doesn&apos;t. When you book a call, you talk to me.</p>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            <a className="pp-link" href="https://www.linkedin.com/in/taha-outbound" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
            <a className="pp-link" href="/about/">Who else is on the team</a>
          </div>
        </div>
      </div>
    </section>
  );
}
