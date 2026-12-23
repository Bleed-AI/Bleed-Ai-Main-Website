import { Section, SectionHead, TextLink } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import AnswerBoard from "../scenes/AnswerBoard";
import ComeBack from "../scenes/ComeBack";
import Shelves from "../scenes/Shelves";

const ID = "ai-search";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="AI recommends you" stack art={<AnswerBoard />}
        sub="Every month we ask ChatGPT, Claude, Perplexity and Google's AI what your buyers ask them, and show you who they name. This is a real board, for companies that sell what we sell." />

      <Section id="reads">
        <SectionHead title="Each assistant reads a different internet." sub="We also save every page they quote. In that reading ChatGPT leaned on Reddit, and Claude never touched it. So a fix that works for one can do nothing for another." />
        <Shelves />
        <p className="sv-src">Share of the pages each assistant cited, 3 November 2026. The largest four kinds are shown. <TextLink href="/blog/ai-search-citation-study-2026/">The full study</TextLink></p>
      </Section>

      <Section id="fix" tone="paper" seed={8}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHead title="Then you get a fix list, in order." sub="This is ours, from the same reading. Yours will look different, but it will be this specific." />
          <ol className="grid gap-0 text-[17.5px] leading-[1.55]">
            {["Get onto the 54 independent lists the assistants quote for our kind of work.", "Claim the review profiles they read, and keep them current.", "Answer the community threads that keep coming up. Properly, as a person.", "Write one page for each question we want to be the answer to, with real numbers in it."].map((t, i) => (
              <li key={t} className="rv flex gap-6 border-t border-[#D9D3C5] py-5 first:border-t-0 first:pt-1"><b className="w-8 flex-none text-[30px] font-bold leading-none tracking-[-.03em] text-[#C4161C]">{i + 1}</b><span>{t}</span></li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="days">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHead title="Ask again eight days later and more than half the names are gone." sub="341 companies the first time. 146 of them came back when we asked the same 20 questions again. One reading tells you very little, so we ask the same way every month and watch what holds." />
          <ComeBack />
        </div>
      </Section>

      <Months id={ID} title="The first three readings." seed={14} />

      <Straight title="Your part, and the limits."
        need={["A look at the 20 questions before we lock them. You know how your buyers talk", "The names of the competitors you lose deals to", "Someone who can change a line in your site's settings, if AI crawlers are blocked"]}
        wont={["That you get named for the broad \u201cbest company for X\u201d questions by a date", "A single score out of 100. You see the real answers and can read them yourself", "That the assistants stay the same. They change, and that is why this runs every month"]}
      />
      <GoesWith id={ID} title="Measuring is half of it." line="The reading tells us where you are missing. Articles and Get cited are the two that change it." />
      <Questions items={[
        { q: "How is this different from a tracking tool?", text: "A tool gives you a dashboard and leaves the rest to you. We pick the questions with you, read the answers, write the fix list and then do the fixes with the other services in your plan." },
        { q: "Can I see the actual answers?", text: "Yes. You get the full text of every answer, the companies it recommended and the pages it quoted." },
        { q: "Do you check it on my account?", text: "No. We ask with a clean setup and live web search on, so your own history does not colour the answers." },
        { q: "Can I get a first reading before I pay?", text: "Yes, that can be your free first build. We run your buyers' questions and write the article that closes the biggest gap." },
      ]} />
    </ServiceShell>
  );
}
