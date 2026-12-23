import { Section, SectionHead, Sheet, TextLink } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import LengthRuler from "../scenes/LengthRuler";

const ID = "articles";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="quoted by AI" stack art={<LengthRuler />}
        sub="Two a month, on your own site, each one answering a question your buyers really type. The numbers below come from one of ours. Go on, drag it." />

      <Section id="inside">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead title="That took a real test." sub="We sent six versions of one email, from 54 to 173 words, to a panel of 84 test inboxes. Gmail didn't care about length. Microsoft did. Those are our own numbers, and that gives people a reason to quote the page." />
            <p className="mt-6 text-[17px] leading-[1.6]"><TextLink href="/blog/cold-email-length-microsoft-spam/">Read the whole article</TextLink></p>
          </div>
          <Sheet tape="right" tilt={0.6} className="rv !p-7 sm:!p-9">
            <h3 className="pp-h3">What goes into every article we make for you</h3>
            <ol className="mt-5 grid gap-5 text-[16.5px] leading-[1.6]">
              <li><b className="font-semibold">A question with a buyer behind it.</b> We take it from what people search, what they ask ChatGPT, and what your own customers ask you before they sign.</li>
              <li><b className="font-semibold">Something only you can say.</b> Your numbers, your cases, your opinion. If you have none written down, we get them out of you in a short call.</li>
              <li><b className="font-semibold">A piece people can use.</b> A slider, a calculator, a table to copy. It keeps people on the page.</li>
              <li><b className="font-semibold">Every source, linked.</b> A buyer can check it, and so can an assistant that is deciding what to quote.</li>
            </ol>
          </Sheet>
        </div>
      </Section>

      <Months id={ID} title="Month one is two finished articles." seed={5} />

      <Straight title="How it splits."
        need={["One short call about the questions your buyers ask", "Your yes on each article before it goes live. Change anything you like", "Access to your site, or someone who can press publish. Without either, you get the finished page as a file"]}
        wont={["A Google position by a date. Long, specific questions often start showing after two or three months, and broad ones take longer", "That an AI assistant quotes you. We build the kind of page they tend to use, and we measure whether they do", "Twenty posts a month. Google acts against sites that publish piles of pages that add nothing"]}
      />
      <GoesWith id={ID} title="Give the article some company." line="LinkedIn posts bring your buyers to it, the lists that AI reads give it links, and the monthly reading tells you if assistants picked it up." />
      <Questions items={[
        { q: "Do you write them with AI?", text: "Mostly, yes. AI agents do most of the production. The question, the data and the point of view come from real work, and you approve every piece of content before it goes live." },
        { q: "Will Google punish that?", text: "Not for being made with AI. Google says it rewards quality content however it is produced. It does act against lots of pages that add nothing, so we publish a few in-depth articles, each with its sources." },
        { q: "Who owns the articles?", text: "You do. They live on your site and stay there if you leave." },
        { q: "I don't have a blog.", text: "Then we set one up on your site in month one. It needs a list page and an article page, nothing fancy." },
      ]} />
    </ServiceShell>
  );
}
