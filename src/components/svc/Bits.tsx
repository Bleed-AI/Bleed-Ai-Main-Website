import { FAQ, FREE_BUILD, TAHA_CALL, TEAM, type Person } from "@/lib/site-copy";

export function Arrow() {
  return (
    <span className="arr" aria-hidden="true">
      &rarr;
    </span>
  );
}

export function FreeBuildButton({ white = false, full = false }: { white?: boolean; full?: boolean }) {
  return (
    <a href={FREE_BUILD.href} className={`btn ${white ? "btn-white" : "btn-red"} ${full ? "w-full sm:w-auto" : ""}`}>
      {FREE_BUILD.label} <Arrow />
    </a>
  );
}

export function CallLink({ className = "" }: { className?: string }) {
  return (
    <a href={TAHA_CALL.href} target="_blank" rel="noopener noreferrer" className={`quiet text-[16px] ${className}`}>
      {TAHA_CALL.label}
    </a>
  );
}

export function AiTag() {
  return <span className="ml-2 inline-block rounded-full bg-[var(--red-soft)] px-2 py-0.5 align-middle text-[12px] font-semibold text-[var(--red)]">AI</span>;
}

/** The "your team this month" roster used in the homepage hero. */
export function TeamRoster() {
  return (
    <div className="card relative overflow-visible p-5 sm:p-7">
      <img
        src="/images/penn/penn-waving.webp"
        alt="Penn, our AI assistant, waving"
        width={150}
        height={125}
        className="penn-float pointer-events-none absolute -right-3 -top-[86px] w-[120px] sm:-right-6 sm:-top-[104px] sm:w-[150px]"
      />
      <p className="m-0 text-[14px] font-medium text-[var(--ink3)]">Your team, every month</p>
      <ul className="m-0 mt-4 list-none space-y-1 p-0">
        {TEAM.map((p) => (
          <li key={p.id} className="flex items-center gap-4 rounded-xl px-1 py-2.5">
            <img src={p.photo} alt={p.ai ? "Penn, a round red felt character" : `${p.name}`} width={48} height={48} className="face h-12 w-12 shrink-0" />
            <div className="min-w-0">
              <p className="m-0 text-[16px] font-semibold leading-tight text-[var(--ink)]">
                {p.name}
                {p.ai && <AiTag />}
                <span className="font-normal text-[var(--ink3)]"> · {p.role}</span>
              </p>
              <p className="m-0 mt-0.5 text-[14.5px] leading-snug text-[var(--ink2)]">{p.forYou}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-[var(--stone)] px-4 py-3">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--red)]" aria-hidden="true" />
        <p className="m-0 text-[14px] text-[var(--ink2)]">A kickoff call with Taha, then a call every month.</p>
      </div>
    </div>
  );
}

export function PersonCard({ p, big = false }: { p: Person; big?: boolean }) {
  return (
    <article className={`card flex h-full flex-col ${big ? "p-7" : "p-6"}`}>
      <img
        src={p.photo}
        alt={p.ai ? "Penn, a round red felt character" : p.name}
        width={big ? 112 : 88}
        height={big ? 112 : 88}
        className={`face ${big ? "h-28 w-28" : "h-[88px] w-[88px]"}`}
      />
      <h3 className="mb-0 mt-5">
        {p.name}
        {p.ai && <AiTag />}
      </h3>
      <p className="m-0 mt-1 text-[15px] font-medium text-[var(--red)]">{p.role}</p>
      <p className="mb-0 mt-3 text-[16px] leading-relaxed">{big ? p.bio : p.forYou}</p>
      {big && p.linkedin && (
        <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="quiet mt-auto pt-5 text-[15px]">
          LinkedIn
        </a>
      )}
    </article>
  );
}

export function Faq({ items = FAQ }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map((x) => (
        <details key={x.q} className="group py-1">
          <summary className="flex items-center justify-between gap-6 py-5 text-[19px] font-semibold text-[var(--ink)]">
            {x.q}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--stone)] text-[var(--ink)] transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="m-0 max-w-[720px] pb-6 text-[17px] leading-relaxed">{x.a}</p>
        </details>
      ))}
    </div>
  );
}
