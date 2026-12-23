import { Section, SectionHead, Ticks } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import CutSheet from "../scenes/CutSheet";
import ReelCuts from "../scenes/ReelCuts";

const ID = "video-repurpose";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="everywhere" stack art={<CutSheet />}
        sub="One recording becomes a YouTube video, clips and posts, each written for its channel. Here's one test of ours, cut five ways." />

      <Section id="recording">
        <SectionHead title="A recording gets the same scissors." sub="This one of ours was 4 minutes 20 long. We marked nine chapters for the full version and cut two vertical shorts out of it. The strip is drawn to scale." />
        <div className="mt-14">
          <ReelCuts>
            <h3 className="pp-h3 mb-5">What comes with every cut</h3>
            <Ticks items={["A title written for that channel", "A description", "A call to action, so people know what to do next"]} />
          </ReelCuts>
        </div>
      </Section>

      <Months id={ID} title="You send footage. We send cuts." seed={9} />

      <Straight title="What goes in, and what may not come out."
        need={["Your footage: a demo, a webinar, a talk, or the monthly video we make with you", "A yes or a no on every cut", "The names of the channels your buyers really use, even if it's only one"]}
        wont={["Views on every channel. Some will do nothing. By month three the one that does best gets more cuts", "A rescue for bad sound. If we can't hear you properly we tell you before we start", "The same number of cuts every time. A recording with two good moments gives you two good shorts"]}
      />
      <GoesWith id={ID} title="No recording yet?" line="Video makes one with you every month, and this takes it from there. LinkedIn posts carry the shorter pieces to your buyers." />
      <Questions items={[
        { q: "Can you use videos I already have?", text: "Yes. Send us what you've got and we tell you which ones are worth cutting. Anyone who appears in them has to be fine with it." },
        { q: "Isn't that the same thing posted five times?", text: "Look at the five pieces at the top. The article gives you the whole test, the carousel gives you seven slides of it and the short video gives you one chart. Someone who sees two of them doesn't feel they've seen it before." },
        { q: "Who puts them online?", text: "You approve every cut first. How they go out we agree in month one: through your connected channel, or you post them with the words we wrote." },
        { q: "How many cuts will I get?", text: "It depends on the recording, so we watch it first and then give you the number. Our 4 minute 20 one gave a full version with chapters and two shorts." },
      ]} />
    </ServiceShell>
  );
}
