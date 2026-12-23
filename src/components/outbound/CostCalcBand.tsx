/** Link band to the one-off campaign cost calculator. Paper card, sits under RoiBand (home/HomeFinalCta). */
export default function CostCalcBand() {
  return (
    <div className="px-5 pt-8 sm:px-8">
      <a href="https://calculator.bleedai.com/" target="_blank" rel="noopener noreferrer" className="ps-sheet ps-band ps-wrap group">
        <div className="flex items-center gap-4">
          <span className="ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 7h16M4 12h10M4 17h7" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </span>
          <div>
            <div className="ps-h3">Want one campaign priced?</div>
            <div className="ps-body">Not after a monthly plan? Price a single campaign for your market and volume.</div>
          </div>
        </div>
        <span className="go">
          Open the campaign cost calculator
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </a>
    </div>
  );
}
