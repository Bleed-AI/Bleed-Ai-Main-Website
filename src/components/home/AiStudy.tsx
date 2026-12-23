import { TextLink } from "@/components/paper/Pieces";

/** Our own reading of 400 AI answers: for each job, in how many of 20 answers the most named company came up. Same numbers as the table in the article. */
const JOBS: [string, number][] = [["SEO articles", 18], ["LinkedIn outreach", 15], ["LinkedIn ghostwriting", 14], ["Cold email", 13], ["Short founder videos", 10], ["Winning back old customers", 6]];

export default function AiStudy() {
  return (
    <section id="ai-study" className="pp-sec">
      <div className="pp-in hm-study">
        <h2 className="pp-h2 rv">Ask an AI who to hire, and it keeps naming the same company.</h2>
        <div className="rv order-last min-[960px]:order-none">
          <p className="pp-sub">From 3 November to 7 December 2026 we asked ChatGPT, Claude, Perplexity and Google AI the questions a small company asks before it hires help.</p>
          <p className="pp-sub mt-3">For SEO articles, one agency was named in 18 of 20 answers. For winning back old customers the best got 6, so that place is still open. We run the same check every month with your buyers&apos; questions, to find the places still open to you.</p>
          <p className="mt-6 text-[16px]"><TextLink href="/blog/ai-search-citation-study-2026/">Read the study and see who was named</TextLink></p>
        </div>
        <figure className="pp-sheet hm-jobs rv" style={{ "--rot": "0.5deg", "--d": "90ms" } as React.CSSProperties}>
          <ul>
            {JOBS.map(([job, n], r) => (
              <li key={job}>
                <span>{job}</span><b>{n}<small> of 20</small></b>
                <i aria-hidden="true">{Array.from({ length: 20 }, (_, k) => <u key={k} className={k < n ? "is-in" : undefined} style={k < n ? ({ "--k": `${r * 60 + k * 35}ms` } as React.CSSProperties) : undefined} />)}</i>
              </li>
            ))}
          </ul>
          <figcaption>Answers that named the same company, out of 20 for each kind of work. We left ourselves out of the count.</figcaption>
        </figure>
      </div>
    </section>
  );
}
