import { Quote, Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import Envelope from "../scenes/Envelope";
import WarmUp from "../scenes/WarmUp";
import c from "./email-campaign.module.css";

const ID = "email-campaign";
const BOOK: { n: string; what: string; from: string; sent: number }[] = [
  { n: "529", what: "people marked interested in a software company's signup offer", from: "out of 11,436 we wrote to", sent: 11436 },
  { n: "102", what: "people marked interested in tickets for a paid event", from: "out of 17,181 we wrote to", sent: 17181 },
  { n: "48", what: "people wrote back to a video studio", from: "out of 423 we wrote to", sent: 423 },
];

export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="a new market" stack art={<Envelope />}
        sub="1,500 emails a month to about 750 buyers you pick, two each. We write them with you, send them and answer whoever writes back." />

      <Section id="book">
        <SectionHead title="Three campaigns we ran, and what came back." sub="They are far apart, and yours will land somewhere else again. Who you write to and what you offer them decide most of it, so those are the two things we keep testing." />
        <ol className={c.book}>
          {BOOK.map((b) => (
            <li key={b.n} className={`${c.line} rv`}>
              <p className={c.num}>{b.n}</p>
              <div><p className={c.what}>{b.what}</p><p className={c.from}>{b.from}</p></div>
              <div className={c.slips} aria-hidden="true">{Array.from({ length: Math.round(b.sent / 100) }, (_, i) => <i key={i} />)}</div>
            </li>
          ))}
        </ol>
        <p className="sv-src max-w-[660px]">Counted by the sending tool. One slip of paper is 100 people. Interested means they answered and wanted to hear more, which is still a long way from a signed deal.</p>
      </Section>

      <Section id="client" width="mid">
        <Quote by="John Speights" role="JAMS Media">Great job on the emails boss. I have a letter of intent coming from a big player!</Quote>
      </Section>

      <Section id="setup">
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHead title="Your own domain stays out of it." sub="We never send cold email from your main domain. We set up separate ones with their own inboxes and warm those for about two weeks. So month one is the list, the words and the first emails." />
          <WarmUp />
        </div>
      </Section>

      <Months id={ID} title="Set up in month one, full size from month two." seed={6} />

      <Straight title="Your side, and the part nobody controls."
        need={["Who buys from you today, and one or two results we can mention", "Your yes on the list and on every email before the first one goes out", "Someone to take the calls. We hand you the conversation and you do the selling"]}
        wont={["A number of replies or meetings. The three campaigns above show how much that moves", "That every email lands in the inbox. Spam filters change, so we check ours every week and adjust", "Anything in week one. New inboxes that rush end up in spam"]}
      />
      <GoesWith id={ID} title="It starts with the list." line="The best email to the wrong 750 people gets nothing. Build the list on a signal, and let the same buyers run into you on LinkedIn." />
      <Questions items={[
        { q: "What happens when somebody replies?", text: "We answer in your voice and keep following up. When a buyer is interested, you get the conversation and the meeting." },
        { q: "Who writes the emails?", text: "We do, with you. You approve every one before the first goes out, and you can change any word." },
        { q: "What if nobody replies?", text: "Then the list, the offer or the words are wrong and we change them. Month two keeps the angle that got replies and replaces the weak one. If email turns out to be the wrong channel for you, we put the effort somewhere else." },
        { q: "Why is there a list to join?", text: "Every outbound client needs their own inboxes and those take time to get ready, so we open outbound in small groups. Join the list and we tell you when yours are ready." },
      ]} />
    </ServiceShell>
  );
}
