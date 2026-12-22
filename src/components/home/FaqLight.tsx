// Five questions, one or two sentences each (redesign preview 2026-12-22). The price lives in the price card, once.
const FAQS: { q: string; a: string }[] = [
  { q: "What counts as one service?", a: "One full marketing service with a fixed amount of work every month, such as 8 LinkedIn posts, 2 articles or a 1,500 email campaign." },
  { q: "Can I really swap a service?", a: "Yes, any service, any month. Your monthly report shows what each one did, and we swap the ones that are not working. The price stays the same." },
  { q: "Is there a contract?", a: "No. It is month to month on a card subscription, and you can cancel whenever you like." },
  { q: "What is the free first build?", a: "One finished piece of work made for your company, free: an article, a LinkedIn post, an AI search check or a first buyer list. No card, no clock. Then you decide." },
  { q: "Who is this for?", a: "B2B companies that already sell, from 2 to 60 people, with no time or team to run every channel well." },
];

export default function FaqLight() {
  return (
    <section id="faq" className="bg-white pb-[72px] pt-4 lg:pb-[120px]">
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <h2 className="rv text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[#0E0E10] lg:text-[40px] lg:leading-[48px]">Common questions.</h2>
        <div className="faq-l rv mt-8 border-t border-[#ECECEF]">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
