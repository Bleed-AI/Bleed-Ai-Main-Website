/** The person behind it, face to face. */
export default function HomeFounder(_props: { creds?: boolean; short?: boolean } = {}) {
  return (
    <section id="founder" className="pp-sec">
      <div className="pp-in hm-founder">
        <figure className="pp-frame rv" style={{ "--rot": "-1.4deg" } as React.CSSProperties}>
          <span className="pp-tape is-left" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/taha-anwar-desk-640.webp" alt="Taha Anwar, Founder of BleedAI" width={640} height={854} loading="lazy" />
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
