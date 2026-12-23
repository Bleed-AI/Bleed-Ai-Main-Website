import { Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import FiveMinutes from "../scenes/FiveMinutes";
import NoteLine from "../scenes/NoteLine";
import WeekPace from "../scenes/WeekPace";
import c from "./linkedin-outreach.module.css";

const ID = "linkedin-outreach";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="conversations" stack art={<NoteLine />}
        sub="We write to 500 to 800 buyers you pick each month, from your own profile, and hand you the replies. These four notes went out from ours." />

      <Section id="who">
        <SectionHead title="The note mattered less than who got it." sub="The personal notes and the plain one did about the same. What did make a difference was who we sent them to. People who had posted something lately said yes more than twice as often." />
        <dl className={`${c.two} rv mt-12`}>
          <div><dt>of the 153 people who had posted recently accepted</dt><dd>24.2%</dd></div>
          <div><dt>of the 63 with nothing recent did</dt><dd>11.1%</dd></div>
        </dl>
        <p className="sv-src max-w-[620px]">Counted on 1 October 2026, in half of that campaign. So when we build your list, we look for people who are active this month.</p>
      </Section>

      <Section id="answer" tone="paper" seed={11}>
        <SectionHead title="Then somebody asks you something real." sub="This one came into our inbox in December. They wanted to know how to show up when buyers ask ChatGPT, and the answer says what to do first and what can wait." />
        <FiveMinutes />
      </Section>

      <Section id="pace">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHead title="Slow at first, on purpose." sub="It's your profile and your name, so we are careful with it. Requests start low while the account warms, go up over the first weeks and stay inside the weekly limit LinkedIn sets. From month two that is up to about 600 a month." />
          <WeekPace />
        </div>
      </Section>

      <Months id={ID} title="Connected in month one, steady from month two." seed={22} />

      <Straight title="Your part, and what depends on them."
        need={["Your LinkedIn profile, connected together with us", "Your yes on the target list and on the messages before they run", "You, once a conversation turns into a real one"]}
        wont={["A share of people who accept. We got 103 out of 495, and your buyers are different people", "Hundreds of requests in the first week. That is how a profile gets into trouble", "That everybody who connects wants a call. Plenty of them only want to read your posts, and that is fine"]}
      />
      <GoesWith id={ID} title="They look at your profile first." line="So it helps when there is something on it. LinkedIn posts take care of that, and an email campaign can reach the people on the list who are never on LinkedIn." />
      <Questions items={[
        { q: "Does it really go out from my own profile?", text: "Yes. Every message is in your own LinkedIn inbox, so you can read along or step in whenever you like." },
        { q: "Can my account get restricted for this?", text: "LinkedIn watches how many requests you send and how people respond. We start low, stay inside the weekly limit and only invite people who have a reason to know you. Nobody can promise it never happens." },
        { q: "How is this different from Buyer network growth?", text: "Network growth gets the right people connected to you, so they start seeing your posts. Outreach is about talking to them." },
        { q: "Who answers when they write back?", text: "We do, or we pass it to you, whichever you prefer. You approve the messages before the first one goes out, and a serious buyer always comes to you." },
      ]} />
    </ServiceShell>
  );
}
