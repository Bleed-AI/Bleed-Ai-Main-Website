/* eslint-disable react/no-unescaped-entities */
import { FREE_EVERY, MIN_SLOTS, money, OUTBOUND_SPECIALIST, priceFor, unitLabel } from "@/lib/slots";

const FAQ = [
  {
    q: "What exactly is a service?",
    a: "A full marketing service we run for you every month, with a clear monthly output: 8 LinkedIn posts, 2 articles, one targeted email campaign, and so on. Each one stands on its own. Your plan is the set of services you hold.",
  },
  {
    q: "What does swapping a service mean?",
    a: "Each service is a full service on its own. If one isn't pulling its weight, swap it for another next month. Articles not moving yet? Swap one for LinkedIn posts. Outbound working? Add more of it. Same price per service, no new agency to hire.",
  },
  {
    q: `Why is every ${FREE_EVERY}th service free?`,
    a: `Because the more of your marketing we run, the better each part works together, and we want growing your plan to always pay off. ${unitLabel(3)} and ${unitLabel(4)} both cost ${money(priceFor(3))} a month. ${unitLabel(8)} get 2 free.`,
  },
  {
    q: `Why is the minimum ${unitLabel(MIN_SLOTS)}?`,
    a: "One service on its own is rarely enough to see a result. Four services that support each other, like posts, a buyer network, articles and outreach, give you something you can judge, and the fourth one is free.",
  },
  {
    q: "What happens if I remove the free service?",
    a: `Your price stays the same. Dropping from ${unitLabel(4)} to 3 saves nothing, because you only paid for 3. That is on purpose: it rewards keeping your 4th.`,
  },
  {
    q: "What does \"Soon\" mean on a service?",
    a: "It is on the menu but not live yet. You can still add it to your plan, and we agree a start date with you on the call.",
  },
  {
    q: "When is the Outbound Specialist plan a better fit?",
    a: `When outbound is already working and you want more of it: several markets, constant tests, a list built per account. It is one plan with three levels, starting with a ${money(OUTBOUND_SPECIALIST.launch.price)} launch month. You pick the level on the Outbound page.`,
  },
];

export default function SmallPrintFaq() {
  return (
    <section className="sec pr-last" id="pricing-faq">
      <div className="sec-inner pr-faq-col">
        <h2 className="sec-h2">Pricing FAQ</h2>
        <div className="pr-faq-list">
          {FAQ.map((f) => (
            <details key={f.q} className="pr-faq">
              <summary>
                {f.q}
                <span className="pr-faq-plus" aria-hidden="true">+</span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
