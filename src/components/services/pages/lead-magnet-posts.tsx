import { Section, SectionHead, Tag } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import SlipChain from "../scenes/SlipChain";
import TearFlyer from "../scenes/TearFlyer";

const ID = "lead-magnet-posts";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="into leads" art={<TearFlyer />}
        sub="Three posts a month, each giving away something your buyers want enough to ask for. We gave away this check. Tear off a question." />

      <Section id="chain">
        <SectionHead title="From a post to a conversation, in four steps." sub="A like tells you a little. Somebody who asks for your checklist has told you what they are working on this week." />
        <p className="mt-7"><Tag>Example</Tag></p>
        <SlipChain />
      </Section>

      <Section id="worth">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.12fr] lg:gap-20">
          <div className="rv">
            <p className="text-[clamp(110px,14vw,184px)] font-bold leading-[.84] tracking-[-.06em]">118</p>
            <p className="mt-6 max-w-[400px] text-[18px] leading-[1.55]">different websites turned up as sources when three assistants answered our eight questions. Clutch and G2 profiles, agencies&apos; own comparison pages, roundups, LinkedIn posts. Whoever asks for the check gets walked through what it found for their own company.</p>
          </div>
          <div>
            <SectionHead title="What makes a free thing worth asking for." />
            <ul className="mt-7 grid gap-0 text-[17px] leading-[1.58]">
              {[["It is about them.", "Our check runs on their company and their buyers' questions. A brochure about us would get no comments."], ["They can use it the same day.", "A checklist, a template, a small tool. If they never talk to you again, it was still useful."], ["Asking for it says something.", "Nobody asks for our check unless they care who ChatGPT recommends, and those are the people we want to talk to. Yours should pick out your buyers the same way."]].map(([b, t]) => (
                <li key={b} className="rv border-t border-[#E4E0D7] py-5 first:border-t-0 first:pt-0"><b className="block text-[19px] font-semibold tracking-[-.012em]">{b}</b>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Months id={ID} title="One good guide first, then better ones." seed={6} />

      <Straight title="What you bring, and what can go wrong."
        need={["What customers ask you before they buy, and what they usually get wrong. The free thing comes out of that", "Your yes on the guide and on each post before they go out", "Regular LinkedIn posts next to it. A profile that only gives things away looks odd"]}
        wont={["A number of comments. It depends on who follows you today, and the first post will tell us", "That everyone who asks can buy. Students and competitors like free things too, so we look at who they are", "Fake deadlines or friends commenting to make it look busy. If nobody wants it, we make something better"]}
      />
      <GoesWith id={ID} title="Then someone has to answer them." line="Post engager follow-up picks out the people who fit your buyer and writes to them. Buyer network growth puts more of those people in front of the next post." />
      <Questions items={[
        { q: "Who makes the guide?", text: "We do, with you. You tell us what you know, we turn it into something people can use in a few minutes. Nothing goes out before you say yes." },
        { q: "What if nobody comments?", text: "Then the offer was wrong and we change it. Month one is one guide and three posts about it, so we can tell if the problem is the guide or the way we wrote about it." },
        { q: "Do people have to leave their email?", text: "Only if there's a reason. A comment is enough for a guide. Our own check asked for a website address, because we can't run it without one." },
        { q: "Isn't \u201ccomment to get it\u201d a bit cheap?", text: "It is when the thing is thin. We've all asked for a guide and got four pages of adverts. Make it good and a comment is simply the easiest way to ask." },
      ]} />
    </ServiceShell>
  );
}
