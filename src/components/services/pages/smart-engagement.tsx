import { Section, SectionHead, TextLink } from "@/components/paper";
import { Fit, Months, Questions, ServiceHero, ServiceShell } from "../parts";
import ClippedNotes from "../scenes/ClippedNotes";
import SpikeBeside from "../scenes/SpikeBeside";

const ID = "smart-engagement";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="buyers' comments" stack art={<SpikeBeside />}
        sub="Useful comments under the posts your buyers already read. We're trying it on our own profile first." />

      <Section id="spike">
        <SectionHead title="If it fits under any post, we throw it out." sub="A comment from us has to add one thing the post didn't have. Here are two of ours under the posts they were written for. Swap them and they stop making sense." />
        <div className="mt-14"><ClippedNotes /></div>
        <p className="mt-10 max-w-[640px] text-[17px] leading-[1.6]">One brings a number from <TextLink href="/blog/ai-search-citation-study-2026/">our own study</TextLink>, the other picks a side and says why. There is no link and no pitch in either.</p>
      </Section>

      <Months id={ID} look="thread" seed={11} />

      <Fit id={ID}
        need={["The people you want to be seen by: buyers, partners, the names your market follows","A few opinions you really hold. Without them every comment sounds the same","You approve the drafts before any comment goes out"]}
        wont={["An opening date. It runs on our own profile until we're happy with it","An answer from the person who wrote the post"]}
        line="LinkedIn posts, so people find something when they click on your name, and Buyer network growth. Both are open today."
      />
      <Questions items={[
        { q: "Are the comments written by AI?", text: "Mostly, yes, like most of what we make. When this opens you approve the drafts before any comment goes out under your name." },
        { q: "Why comment, when I already post?", text: "Your posts mostly reach people who follow you already. Comments get you in front of the ones who don't." },
        { q: "Can I get on the list for it?", text: "Yes. Tell us on a call and we'll let you know when it opens. Until then we start with a service that is live." },
      ]} />
    </ServiceShell>
  );
}
