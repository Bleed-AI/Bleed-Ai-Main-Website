import { Section, SectionHead } from "@/components/paper";
import { Fit, Months, Questions, ServiceHero, ServiceShell } from "../parts";
import FilmScreen from "../scenes/FilmScreen";
import MarkedScript from "../scenes/MarkedScript";
import TapeStack from "../scenes/TapeStack";

const ID = "video";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="without making one" stack art={<FilmScreen src="/images/services/video/email-length-25s.mp4" poster="/images/services/video/email-length-25s-poster.webp" />}
        sub="We find the idea, write the script, record the screen and edit. You read the script." />

      <Section id="ten-minutes">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <SectionHead title="What your part looks like." sub="The script arrives written. You read it through, cross out whatever you would never say, and share your screen for the parts where people need to see the real thing. That's your part of the month done, about 10 minutes of reading and one screen recording." />
          <MarkedScript />
        </div>
      </Section>

      <Months id={ID} look="film" seed={6} />

      <Section id="ours">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div className="order-last lg:order-first"><TapeStack /></div>
          <SectionHead title="We make them for ourselves too." sub="Four that went out on Taha's LinkedIn between the end of November and 10 December. Each one shows something we had just counted or built." />
        </div>
      </Section>

      <Fit id={ID}
        need={["You pick the topic and go through the script with a red pen","A shared screen, if the video shows your product or your work","One real thing from your business: a number, a job that went wrong, a customer who agrees to be named"]}
        wont={["Views by a date. A new channel starts quiet","That one video sells for you. It gives a buyer who is already looking ten minutes of how you think"]}
        line="Video everywhere, which cuts the same recording for your other channels, and LinkedIn posts, which put it in front of your buyers."
      />
      <Questions items={[
        { q: "Do I have to be on camera?", text: "No. The film at the top of this page has no camera in it at all. Your part is reading the script and sharing your screen." },
        { q: "What if I don't like the script?", text: "Cross it out and we rewrite it. We don't start the edit until you have said yes to the topic and the script, and you approve the finished video before it goes live." },
        { q: "Whose voice is in it?", text: "We agree that before the first one. It can be yours, recorded at your desk, or a voice we bring." },
        { q: "What would mine be about?", text: "Something your buyers already ask before they sign. We bring the topic with the reason we picked it, and you can swap it." },
        { q: "Can I get more than one a month?", text: "Yes, in a larger plan. From month three we make more of the format that did best." },
      ]} />
    </ServiceShell>
  );
}
