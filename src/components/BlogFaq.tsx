export interface FaqItem {
  question: string;
  answer: string;
}

interface Props {
  items: FaqItem[];
}

// Paper theme: plain details rows, all answers in the HTML for crawlers (styles: app/blog/_paper/paper-sub.css .ps-faq).
// Used only by the blog post page.
export default function BlogFaq({ items }: Props) {
  if (items.length === 0) return null;

  return (
    <section className="ps-faq">
      <h2>Frequently Asked Questions</h2>
      <div>
        {items.map((item, i) => (
          <details key={i} open={i === 0}>
            <summary>
              <span>{item.question}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
                <path d="M12 4v16m8-8H4" />
              </svg>
            </summary>
            <p className="ps-ans">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
