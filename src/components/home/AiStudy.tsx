import { TextLink } from "@/components/paper/Pieces";

/** Our own reading of 400 AI answers: for each job, in how many of 20 answers the most named company came up. Same numbers as the table in the article. */
const JOBS: [string, number][] = [["SEO articles", 18], ["LinkedIn outreach", 15], ["LinkedIn ghostwriting", 14], ["Cold email", 13], ["Short founder videos", 10], ["Winning back old customers", 6]];

export default function AiStudy() {
  return (
    <section id="ai-study" className="pp-sec">
      <div className="pp-in hm-study">
        <div className="rv">
          <h2 className="pp-h2">Ask AI about one job and the same name keeps coming up.</h2>
          <p className="pp-sub mt-4">From 3 November to 7 December 2026 we asked ChatGPT, Claude, Perplexity and Google&apos;s Gemini 20 questions a small company asks before it hires help. 400 answers.</p>
          <p className="pp-sub mt-3">For SEO articles, one agency was in 18 of 20. For winning back old customers the best was in 6, so that place is still open. We run this check every month with your buyers&apos; questions, to find the places still open to you.</p>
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
          <figcaption>Answers that named the same company, out of 20 for each job</figcaption>
        </figure>
      </div>
    </section>
  );
}
