import { Section, SectionHead, Ticks } from "@/components/paper";
import { Fit, Months, Questions, ServiceHero, ServiceShell } from "../parts";
import CutSheet from "../scenes/CutSheet";
import ReelCuts from "../scenes/ReelCuts";

const ID = "video-repurpose";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="everywhere" stack art={<CutSheet />}
        sub="One recording becomes a YouTube video, clips and posts, each written for its channel." />

      <Section id="recording">
        <SectionHead title="A recording gets the same scissors." sub="This one of ours was 4 minutes 20 long. We marked nine chapters for the full version and cut two vertical shorts out of it. The strip is drawn to scale." />
        <div className="mt-14">
          <ReelCuts>
            <h3 className="pp-h3 mb-5">What comes with every cut</h3>
            <Ticks items={["A title written for that channel", "A description", "A call to action, so people know what to do next"]} />
          </ReelCuts>
        </div>
      </Section>

      <Months id={ID} look="film" seed={9} />

      <Fit id={ID}
        need={["Your footage: a demo, a webinar, a talk, or the monthly video we make with you","You approve every cut","The channels your buyers really use, even if it's only one"]}
        wont={["Views on every channel. Some will do nothing, and by month three the best one gets more cuts","The same number of cuts every time. A recording with two good moments gives you two good shorts"]}
        line="Video, if you have no recording yet. We make one with you every month and this takes it from there."
      />
      <Questions items={[
        { q: "Can you use videos I already have?", text: "Yes. Send us what you've got and we tell you which ones are worth cutting. Anyone who appears in them has to be fine with it." },
        { q: "Won't people see the same thing five times?", text: "Look at the five pieces at the top. The article gives you the whole test, the carousel gives you seven slides of it and the short video gives you one chart. Someone who sees two of them doesn't feel they've seen it before." },
        { q: "Who puts them online?", text: "You approve every cut first. How they go out we agree in month one: through your connected channel, or you post them with the words we wrote." },
        { q: "How many cuts will I get?", text: "It depends on the recording, so we watch it first and then give you the number. Our 4 minute 20 one gave a full version with chapters and two shorts." },
      ]} />
    </ServiceShell>
  );
}
