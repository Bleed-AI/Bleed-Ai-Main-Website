import { Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import FilmScreen from "../scenes/FilmScreen";
import MarkedScript from "../scenes/MarkedScript";
import TapeStack from "../scenes/TapeStack";

const ID = "video";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="without making one" stack art={<FilmScreen src="/images/services/video/email-length-25s.mp4" poster="/images/services/video/email-length-25s-poster.webp" />}
        sub="We find the idea, write the script, record the screen and do the edit. You read the script. Here is one of ours with its script: press any line and the film jumps there." />

      <Section id="ten-minutes">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <SectionHead title="What your ten minutes look like." sub="The script arrives written. You read it through, cross out whatever you would never say, and share your screen for the parts where people need to see the real thing. That's your part of the month done." />
          <MarkedScript />
        </div>
      </Section>

      <Months id={ID} title="Three months, three videos." seed={6} />

      <Section id="ours">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div className="order-last lg:order-first"><TapeStack /></div>
          <SectionHead title="We make them for ourselves too." sub="Four that went out on Taha's LinkedIn between the end of November and 10 December. Each one starts from something we counted or built that month, so there was something to show." />
        </div>
      </Section>

      <Straight title="Your part is small. It still matters."
        need={["A yes or a no on the topic, then your red pen on the script", "A shared screen, if the video shows your product or your work", "One real thing from your business: a number, a job that went wrong, a customer who said yes to being named"]}
        wont={["Views by a date. A new channel starts quiet", "A film crew. You get your screen, clear writing and a careful edit", "That one video sells for you. It gives a buyer who is already looking ten minutes with how you think"]}
      />
      <GoesWith id={ID} title="Cut it up, then post it." line="Video everywhere turns the same recording into cuts for other channels, and LinkedIn posts put it in front of your buyers." />
      <Questions items={[
        { q: "Do I have to be on camera?", text: "No. The film at the top of this page has no camera in it at all. Your part is reading the script and sharing your screen." },
        { q: "What if I don't like the script?", text: "Cross it out and we rewrite it. We don't start the edit until you have said yes to the topic and the script, and you approve the finished video before it goes live." },
        { q: "What would mine be about?", text: "Something your buyers already ask before they sign. We bring the topic with the reason we picked it, and you can swap it." },
        { q: "Can I get more than one a month?", text: "Yes. Each extra video counts as one more service in your plan. From month three we make more of the format that did best." },
      ]} />
    </ServiceShell>
  );
}
