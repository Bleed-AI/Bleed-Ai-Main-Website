import { Section, SectionHead, TextLink } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import AnswerBoard from "../scenes/AnswerBoard";
import ComeBack from "../scenes/ComeBack";
import PagePile from "../scenes/PagePile";

const ID = "ai-search";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="AI recommends you" stack art={<AnswerBoard />}
        sub="Every month we ask ChatGPT, Claude, Perplexity and Google's AI what your buyers ask them, and show you who they name. This is a real board from our own market." />

      <Section id="reads">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <SectionHead title="ChatGPT pulls up 36 pages and shows three." sub="That was the average over 180 answers in December 2026. Plenty of reports count the whole pile. We keep the two apart, so you know which pages your buyer really saw." />
            <p className="mt-5 text-[17.5px] leading-[1.6]">78% of the links it did show went to the website of a company it was recommending. So your own pages are the first thing we fix.</p>
            <p className="mt-5 text-[17px]"><TextLink href="/blog/what-sources-does-chatgpt-use/">What was in the pile</TextLink></p>
          </div>
          <PagePile />
        </div>
      </Section>

      <Section id="fix" tone="paper" seed={8}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHead title="Then you get a fix list, in order." sub="Yours names the pages and the questions. This is the order we work in." />
          <ol className="grid gap-0 text-[17.5px] leading-[1.55]">
            {["Pick the one job you want to be named for. If a company already owns it, go narrower.", "Let their crawlers in. Some sites turn them away at the firewall and nobody there knows.", "Say on your own pages what you do, who it's for and what it costs, in sentences somebody could repeat.", "Get onto the lists and articles that keep coming up for that job."].map((t, i) => (
              <li key={t} className="rv flex gap-6 border-t border-[#D9D3C5] py-5 first:border-t-0 first:pt-1"><b className="w-8 flex-none text-[30px] font-bold leading-none tracking-[-.03em] text-[#C4161C]">{i + 1}</b><span>{t}</span></li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="days">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <SectionHead title="Ask once and you've measured luck." sub="We asked the same 20 questions three times in December. Two thirds of the names came up once and never again. So we ask every month, more than once, and count how often you come up." />
            <p className="mt-5 text-[17px]"><TextLink href="/blog/ai-search-citation-study-2026/">Read the whole study, 400 answers</TextLink></p>
          </div>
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
