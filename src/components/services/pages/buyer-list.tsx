import { Section, SectionHead, TextLink } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import CardTray from "../scenes/CardTray";
import Tally from "../scenes/Tally";
import c from "./buyer-list.module.css";

const ID = "buyer-list";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="your best buyers" art={<CardTray />}
        sub="We look for companies showing the signs your best customers showed, then for the right person in each. These eight cards come from a list we built in June. Flip through it." />

      <Section id="count" tone="paper" seed={9}>
        <SectionHead title="Most of the work is leaving companies out." sub="Our signal for that list was a fresh sales or marketing job. This is the first pass, start to finish." />
        <Tally />
      </Section>

      <Section id="signal">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="rv">
            <h2 className={c.big}>646 <span className="sr-only">people on the final list</span></h2>
            <p className="mt-6 text-[19px] leading-[1.5]">people on the final list, once a second pass had gone back another week.</p>
            <div className={c.bar}><p><b>409</b> from jobs up to 7 days old</p><p><b>237</b> from jobs 8 to 14 days old</p></div>
          </div>
          <div>
            <SectionHead title="Your signal will be a different one." sub="It depends on what was going on at your best customers just before they bought." />
            <ul className={c.signs}>
              <li>They posted a job your product could do. <TextLink href="/services/job-signals/">Job signals</TextLink></li>
              <li>They commented under a competitor&apos;s post. <TextLink href="/services/competitor-engagers/">Competitor audience</TextLink></li>
              <li>They wrote about the problem themselves. In December we read 1,701 LinkedIn posts for a list like that and kept 352 people, each company checked on the web.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Months id={ID} title="Each list learns from the one before." seed={16} />

      <Straight title="What we ask, and where a list stops."
        need={["Your best customers, and what was going on there when they bought", "The names to leave alone: clients, partners, deals that are already open", "A yes on the list before anybody gets written to"]}
        wont={["4,000 names every month whatever happens. If your market is small, the list is small and we say so", "That everybody on it is ready to buy. A signal says the timing looks good", "That nobody has changed jobs since. We check before you get it, and people still move"]}
      />
      <GoesWith id={ID} title="Then somebody has to write to them." line="Email, LinkedIn and a card in the post can all start from this list. Who answers tells us which signal to keep." />
      <Questions items={[
        { q: "How is this different from buying a list?", text: "A bought list starts with an industry and a headcount. This one starts with something that just happened at the company, and we read every company before it goes on." },
        { q: "Is the list mine?", text: "Yes. You get it as a file, you can use it in your own tools, and it stays yours if you leave." },
        { q: "What can count as a signal?", text: "Anything we can see from outside: a job post, a new hire, a comment on LinkedIn, a visit to your site. Your best customers usually have one or two of these in common." },
        { q: "What does the button at the top do?", text: "It puts you in line for outbound. We open that in small groups, because every client needs their own setup, and we tell you when it is your turn." },
      ]} />
    </ServiceShell>
  );
}
