import { Section, SectionHead, TextLink, Ticks } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import ClippedNotes from "../scenes/ClippedNotes";
import Spike from "../scenes/Spike";

const ID = "smart-engagement";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="buyers' comments" stack art={<ClippedNotes />}
        sub="Useful comments under the posts your buyers already read. We're trying it on ourselves first. Here are two we left." />

      <Section id="spike">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Spike />
          <div>
            <SectionHead title="If it fits under any post, it goes on the spike." sub="A comment from us has to add one thing the post didn't have. If we have nothing to add, we don't leave one." />
            <div className="rv mt-8">
              <h3 className="pp-h3 mb-5">What the two at the top added</h3>
              <Ticks items={[<>One brought a number from <TextLink href="/blog/ai-search-citation-study-2026/">our own study</TextLink></>, "The other picked a side and said why", "Neither has a link, a pitch or our company's name in it"]} />
            </div>
          </div>
        </div>
      </Section>

      <Months id={ID} title="How it will run once it opens." seed={11} />

      <Straight title="If you want it when it's ready."
        need={["The people you want to be seen by: buyers, partners, the names your market follows", "A few opinions you really hold. Without them it ends up on the spike", "A yes on the comment drafts before any of them go out"]}
        wont={["An opening date. It runs on our own profile until we're happy with it", "An answer from the person who wrote the post. They may never react", "A pile of comments. We'd rather leave one good one"]}
      />
      <GoesWith id={ID} title="Two you can start with today." line="LinkedIn posts give people something to read when they click on your name. Buyer network growth connects you to the people whose posts you would comment on." />
      <Questions items={[
        { q: "Are the comments written by AI?", text: "Mostly, yes, like most of what we make. When this opens you approve the drafts before any comment goes out under your name." },
        { q: "Isn't posting enough?", text: "It does a different job. Your post mostly reaches people who already follow you. A comment sits under something your buyer is reading anyway." },
        { q: "Can I get on the list for it?", text: "Yes. Tell us on a call and we'll let you know when it opens. Until then we start with a service that is live." },
      ]} />
    </ServiceShell>
  );
}
