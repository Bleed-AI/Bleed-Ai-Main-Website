import { Section, SectionHead, Steps } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import GuestList from "../scenes/GuestList";

const ID = "post-engagers";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="your posts" stack art={<GuestList />}
        sub="We check everyone who likes or comments. Only the ones who could buy from you get a message. The rest are left alone." />

      <Section id="most" tone="ink" seed={7}>
        <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <p className="rv text-[clamp(64px,10.5vw,142px)] font-bold leading-[.92] tracking-[-.055em]"><span className="block text-[#8D877A]">2,000</span><span className="block">423</span></p>
          <div>
            <SectionHead title="Most likes don't come from buyers." sub="In August 2026 we read everyone who liked or commented on 27 posts by a well-known investor. About 2,000 people. 423 of them fit the kind of buyer we were after." />
            <p className="mt-5 text-[17px] leading-[1.6]">That was somebody else&apos;s audience. On your own posts the share will be different, and the work is the same: read all of them, keep the few.</p>
          </div>
        </div>
      </Section>

      <Section id="week">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHead title="What happens every week." sub="A like is a small thing, so the first message is small too: one question about the post they liked, and no link." />
          <Steps items={[
            { title: "We list everyone who liked or commented", body: "Month one also goes back over your recent posts." },
            { title: "We look each of them up", body: "What they do, for what kind of company, how big it is and where." },
            { title: "The ones who fit get one short message", body: "On LinkedIn, or by email if their address checks out." },
            { title: "Whoever writes back gets an answer", body: "We handle the reply or pass it to you. You choose." },
          ]} />
        </div>
      </Section>

      <Months id={ID} title="It starts with posts you already have." seed={10} />

      <Straight title="Who gets a message is your call."
        need={["Who you sell to: the job, the size of the company, the country. And who we never write to", "Your yes on the messages before the first ones go out", "Posts that keep going out. This runs on top of them"]}
        wont={["A big number. If few of your buyers follow you yet, few of them will turn up on the list", "That everyone we write to answers", "Messages to people who don't fit, so that a report looks busy"]}
      />
      <GoesWith id={ID} title="It needs posts, and buyers reading them." line="LinkedIn posts give people something to react to. Buyer network growth brings more of the right ones in, so more names stay on the list." />
      <Questions items={[
        { q: "The title says everyone. Do you message everyone?", text: "No. We look at everyone and write to the ones who fit your buyer. In the example on this page that is three people out of twelve." },
        { q: "Isn't it a bit creepy?", text: "They liked your post in public, under their own name, so a question about it is normal. What people can't stand is a pitch the minute they tap a heart. We don't send those." },
        { q: "Who writes the messages?", text: "AI agents write most of it, in your voice, and you approve the messages before the first ones go out." },
        { q: "Can you start with posts I already have?", text: "Yes. In month one we list the people from your recent posts and start with the ones who fit." },
      ]} />
    </ServiceShell>
  );
}
