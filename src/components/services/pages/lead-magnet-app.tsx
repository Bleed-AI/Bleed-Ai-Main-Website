import { Example, Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import AddingMachine, { LeadSlip } from "../scenes/AddingMachine";
import c from "./lead-magnet-app.module.css";

const ID = "lead-magnet-app";
const TOOLS = [
  { who: "A freight company", ask: "Are you overpaying on this lane?", asks: "Where it goes, how many loads a month, what you pay now.", know: "which lanes they run, how often, and the price you have to beat." },
  { who: "An IT support firm", ask: "What does one hour of downtime cost you?", asks: "How many people can't work, and how often it happened this year.", know: "how big they are and how badly their current support is doing." },
  { who: "A heating and cooling contractor", ask: "Repair it or replace it?", asks: "The age of the unit, what broke, what the last repair cost.", know: "who is about to buy a new one, and roughly when." },
];

export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="collects leads" stack art={<AddingMachine />}
        sub="This one is ours and it works. It adds up what a cold email campaign could bring in. Move a slider and watch the strip." />

      <Section id="slip" tone="paper" seed={16}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <SectionHead title="Now look at it from the other side." sub="If that calculator were yours, this would be on your desk now, with the numbers you just picked. A contact form gives you a name. This tells you what to talk about." />
          <div>
            <LeadSlip />
            <p className="sv-src">Your numbers stay in your browser. We don&apos;t get them.</p>
          </div>
        </div>
      </Section>

      <Section id="tools">
        <SectionHead title="Yours answers the question your buyers already ask." sub="Pick the one with a number in the answer. Three made up companies, to show what we mean." />
        <ul className={c.tools}>
          {TOOLS.map((t) => (
            <li key={t.ask} className="rv">
              <div><p className={c.who}>{t.who} <Example /></p><h3 className={c.ask}>{t.ask}</h3></div>
              <div className={c.two}><p><b>It asks:</b> {t.asks}</p><p><b>You then know</b> {t.know}</p></div>
            </li>
          ))}
        </ul>
      </Section>

      <Months id={ID} title="A first version in month one." seed={11} />

      <Straight title="What we need, and where we stop."
        need={["The sum you do on the back of an envelope in sales calls. Often that is the tool", "The real numbers behind it, so it doesn't make things up", "Your yes on the first version, and one person who gets the leads"]}
        wont={["A number of leads. That depends on how many people see it", "A tool that always says yes. If the honest answer is \u201cnot worth it for you\u201d, it says so", "An email wall in front of the answer. People see their result first"]}
      />
      <GoesWith id={ID} title="Put it where people already are." line="Inside an article, under a LinkedIn post, or on your homepage. One tool can do all three." />
      <Questions items={[
        { q: "What does a visitor have to leave?", text: "Their email, if they want the full version sent to them. The answer itself shows right away." },
        { q: "Where does it live?", text: "On your own site. If we can't get in there, it runs on a hosted link that you put behind a button." },
        { q: "Where do the leads go?", text: "To you by email from the first day it is live. In month two we send them on to the place you work in, like your CRM or a sheet." },
        { q: "What if we have no idea for a tool?", text: "Then tell us what every buyer wants to know before they sign. We come back with a tool that answers it, and you say yes or no before we build." },
      ]} />
    </ServiceShell>
  );
}
