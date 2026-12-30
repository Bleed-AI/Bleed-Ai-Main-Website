import { Faq, Section, SectionHead, type QA } from "@/components/paper";
import { PLAN_FROM } from "@/lib/offer";

const P = `$${PLAN_FROM.toLocaleString("en-US")}`;
const QA_LIST: QA[] = [
  { q: "When do the leads start?", text: "If people already visit your site, they can start leaving their details once the page and the calculator are live, in the first two months. If almost nobody visits, it depends on the posts, LinkedIn requests and emails that send people there. Articles are slower: expect the first ones to show up in Google for narrow questions after two to three months." },
  { q: "What kind of calculator would you build for us?", text: "Something your buyer already works out on the back of an envelope: what it costs, what waiting costs, whether they're ready. We bring three ideas to the first call and you pick one. If there is no sum to do in your business, a short quiz or a guide does the same job." },
  { q: "Where does it all live?", text: "On your own site if we can add it there. If not, on a page we host for you, in your colours. The page, the articles and the calculator are yours to keep." },
  { q: "Can I buy only a landing page?", text: `Yes. One month at ${P} gets you the page and the rest of that month's work, usually the calculator and articles. You can stop after that.` },
  { q: "Is anything paid on top?", text: "Only if you move work into emails on this plan. They go out from separate domains, about $13 each, once, and the domains are yours to keep. New inboxes warm up for about two weeks before the first email. We pay for all the other tools." },
  { q: "How many articles is unlimited?", text: "As many as you want in total, up to 1 new one a week. The next one starts when you've answered on the last. In health, legal and finance it's 2 a month, because your own expert has to approve each one." },
  { q: "Who answers the leads?", text: "You do, with the first reply already written from what they typed. Read it, change it, press send." },
  { q: "Can the leads go into our CRM?", text: "They land in an inbox you choose first. Putting them in your CRM is one of the automations we build, and it counts as a goal of its own, so it takes the place of other work that month." },
  { q: "Will it look like us?", text: "Yes. Your fonts, your colours, the way you talk. You see a draft before anything goes live, and every piece gets two rounds of changes." },
  { q: "Do I need a whole new website?", text: "No. We rebuild one page, the one that matters most. The rest of your site stays as it is." },
  { q: "How much of my time does it take?", text: "One call a month, the questions your buyers ask you, and a yes on each piece before it goes live." },
];

export default function Questions() {
  return (
    <Section id="questions" width="text">
      <SectionHead title="Questions owners ask." />
      <div className="mt-8"><Faq items={QA_LIST} schema /></div>
    </Section>
  );
}
