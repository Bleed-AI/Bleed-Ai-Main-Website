import { Section, SectionHead, TextLink } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import VisitorBook, { Badge } from "../scenes/VisitorBook";

const ID = "website-visitors";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="visiting your site" stack art={<VisitorBook />}
        sub="Most people look around and leave without a word. This would tell you which companies they came from, and which of them are worth a message. It isn't open yet, so the book below is an example." />

      <Section id="badge">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Badge />
          <div>
            <SectionHead title="You get the company. The name stays empty." />
            <div className="mt-6 grid gap-5 text-[17px] leading-[1.6]">
              <p><b className="font-semibold">What a visit can show:</b> the company, where it is, which pages it opened and how often it came back.</p>
              <p><b className="font-semibold">What it can&apos;t:</b> who was sitting there. You learn that when they tell you, in a form, a booking or a reply. Some visits can&apos;t be matched to a company at all.</p>
              <p>So the message goes to the person who most likely handles this at that company. It talks about their work, and it doesn&apos;t pretend to know who clicked.</p>
            </div>
          </div>
        </div>
      </Section>

      <Months id={ID} title="What you would get each month, once it opens." seed={13} />

      <Straight title="What we already know about it."
        need={["A small piece of code on your site, and a line about it on your privacy page", "Pages worth coming back to. A price, a case study, a way to book", "Enough visits. With a handful a week, start with something else"]}
        wont={["An opening date. We'd rather build it properly first", "The name of the person who visited", "That a visit means they want to buy. Two of the five in the book are worth a message"]}
      />
      <GoesWith id={ID} title="You don't have to wait for it." line="Job signals and the signal list are open today. They find companies with a reason to talk to you, even if they have never been on your site." />
      <Questions items={[
        { q: "When does it open?", text: "We don't have a date yet. Join the outbound list and we write to you when it does." },
        { q: "Is it legal to do this?", text: "It depends on where your visitors are. It looks at companies and not at people, and your privacy page has to say so. If many of your visitors are in Europe, ask your lawyer before you switch on any tool like this." },
        { q: "Won't people find it creepy?", text: "They would if we wrote \u201cwe saw you on our pricing page\u201d. So we don't. The visit decides who gets a message and when, and the message is about them." },
        { q: "What can we do until then?", text: "Give visitors a reason to say who they are. A small tool on your site does that, and it is open today.", a: <p>Give visitors a reason to say who they are. A <TextLink href="/services/lead-magnet-app/">small tool on your site</TextLink> does that, and it is open today.</p> },
      ]} />
    </ServiceShell>
  );
}
