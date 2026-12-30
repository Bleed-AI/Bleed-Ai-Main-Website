import { Faq, Section, SectionHead, type QA } from "@/components/paper";
import { PLAN_FROM } from "@/lib/offer";

const P = `$${PLAN_FROM.toLocaleString("en-US")}`;
const QA_LIST: QA[] = [
  { q: "When do the leads start?", text: "Once the page and the calculator are live, in the first two months, for people who already visit. If almost nobody visits, it depends on the posts, requests and emails that send people there. Articles are slower: two to three months before the first ones show up in Google. We won't promise a number of leads, because nobody honest can." },
  { q: "We don't sell anything you can calculate. Does this still work?", text: "Then it's a quiz or a short guide: am I ready, which one do I need, what should I ask a supplier. We bring three ideas to the first call and you pick one." },
  { q: "The person who built our website left. Who puts it up?", text: "We do, if somebody can let us in. If nobody can, it goes on a page we host for you, in your colours. The page, the articles and the calculator are yours to keep." },
  { q: "Who answers the leads?", text: "You do. Each one comes with a first reply written from what they typed. Read it, change it, press send. Putting leads into your CRM is one of the automations you can pick, and it takes the place of other work that month." },
  { q: "Can I buy only a landing page?", text: `Yes. One month at ${P} gets you the page and the rest of that month's work, usually the calculator, posts and articles. You can stop after that.` },
  { q: "How many articles is unlimited?", text: "As many as you want in total, up to 1 new one a week, in every plan. The next one starts when you've answered on the last. In health, legal and finance it's up to 2 a month, because your own expert has to approve each one." },
  { q: "How much of my time does it take, and who writes it?", text: "One strategy call a month, the questions your buyers ask you, and your yes. AI does the drafting and the counting. You approve every piece of content." },
];

export default function Questions() {
  return (
    <Section id="questions" width="text" className="ib-faq">
      <SectionHead title="Before you ask." />
      <div className="mt-8"><Faq items={QA_LIST} schema /></div>
    </Section>
  );
}
