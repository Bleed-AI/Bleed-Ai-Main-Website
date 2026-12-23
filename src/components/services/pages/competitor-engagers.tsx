import { Example, Section, SectionHead, Sheet } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import DipStrips from "../scenes/DipStrips";
import Sieves from "../scenes/Sieves";

const ID = "competitor-engagers";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="audience" art={<Sieves />}
        sub="We read who likes and comments on the posts your buyers follow, throw out everyone who would never buy from you, and write to the rest on LinkedIn and email. This is our own run, on one popular investor's posts." />

      <Section id="crowds">
        <SectionHead title="We tested three crowds and dropped two." sub="Before we read anyone's posts properly, we check who is under them. All three were well-known names in our market. Only one had enough buyers in the comments to be worth the work. Your competitors get the same check." />
        <div className="mt-14"><DipStrips /></div>
      </Section>

      <Months id={ID} title="One list first, then every week." seed={7} />

      <Section id="message">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div className="order-last grid gap-0 lg:order-first">
            <Sheet tone="cream" tilt={-1.2} className="rv max-w-[430px] !p-6">
              <p className="flex flex-wrap justify-between gap-x-4 text-[14px] text-[#6A6558]"><span>Sam, under a competitor&apos;s post</span><Example>Example</Example></p>
              <p className="mt-2 text-[17px] leading-[1.5]">Does anyone cover Colorado in summer? We keep getting two different quotes for the same lane.</p>
            </Sheet>
            <Sheet tape="right" tilt={0.7} className="rv z-[1] -mt-3 ml-auto w-[calc(100%-22px)] max-w-[500px] !p-7" style={{ "--d": "160ms" } as React.CSSProperties}>
              <p className="flex flex-wrap justify-between gap-x-4 text-[14px] text-[#6A6558]"><span>Our first message to Sam</span><Example>Example</Example></p>
              <p className="mt-3 text-[17px] leading-[1.6]">Hi Sam, you asked about Colorado cover last week. The two quotes are usually one with a second driver and one without. Is it for the Denver site? I can tell you which one you need.</p>
            </Sheet>
          </div>
          <SectionHead title="We write about what they said." sub="A like tells us who to look at. A comment tells us what to say. The message picks up their question and leaves the competitor out of it. You approve the messages before the first one goes out." />
        </div>
      </Section>

      <Straight title="What it takes, and where it stops."
        need={["The names your buyers follow, competitors first", "Who you want to reach: company size, country, job", "Your yes on the first messages"]}
        wont={["Replies. A like is a small thing, and many people never answer", "A huge list. Most of the pile gets thrown out, as you can see at the top", "That every competitor is worth it. If the wrong people are under their posts, we tell you and pick another"]}
      />
      <GoesWith id={ID} title="Do your own crowd too." line="Post engager follow-up does this with the people under your own posts, and LinkedIn posts give them something to stop at." />
      <Questions items={[
        { q: "Isn't it strange to message someone because they liked a post?", text: "It is if you open with that. We write about the subject they were talking about, so the message makes sense even to someone who has forgotten the post." },
        { q: "What if my competitors don't post on LinkedIn?", text: "Then we use the people your buyers follow: an investor, a writer, a well-known founder in your field. That is what we did in the run on this page." },
        { q: "Will my competitor find out?", text: "We don't name them or message from anywhere near their page. The people we write to can see it's from you, and people do talk to each other." },
        { q: "Where do the email addresses come from?", text: "We look each one up and check it before anything is sent. If an address doesn't pass, we don't email that person." },
      ]} />
    </ServiceShell>
  );
}
