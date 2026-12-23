import { TRIAL } from '@/lib/slots';

// Offers the free first build, same words as the end-of-article button. Paper card (styles: app/blog/_paper/paper-sub.css).
export default function InlineCta() {
  return (
    <div className="ps-card ps-tape ps-cta">
      <div className="ps-cta-row">
        <div>
          <div className="ps-k">Want this for your business?</div>
          <h3>{TRIAL.label}.</h3>
          <p>{TRIAL.sub}</p>
        </div>
        <a href={TRIAL.href} className="hl-btn" style={{ whiteSpace: 'nowrap' }}>
          Get your first build free
        </a>
      </div>
    </div>
  );
}
