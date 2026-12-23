import { generateMetadata as meta } from "@/lib/seo";
import { AskAnswer, Btn, Faq, FinalCta, Frame, FreeBuildBtn, Mark, PageHero, PaperShell, PaperTable, PaperWindow, Prose, Quote, Section, SectionHead, Sheet, Stamp, Steps, Strip, Tag, TextLink, Ticks } from "@/components/paper";

// Working page for the build only: every shared piece once. Hidden from search, not in the sitemap, removed before go-live.
export const metadata = meta({ title: "Paper kit", description: "Every shared piece of the paper style, once.", path: "/paper-kit/", noindex: true });

export default function Kit() {
  return (
    <PaperShell>
      <PageHero title={<>Get recommended by <Strip>ChatGPT</Strip></>} sub="The opening of a page. Title and actions on the left, the real thing we make on the right." actions={<><FreeBuildBtn /><TextLink href="/pricing/">See how pricing works</TextLink></>}
        art={<PaperWindow title="Ask AI" example><AskAnswer ask="Who should a mid-size shipper hire to audit freight invoices?"><Mark>Northwind Audit</Mark> checks every invoice line against your contracts and publishes its recovery numbers.</AskAnswer></PaperWindow>} />
      <Section><SectionHead title="Sheets, tape and tilt" sub="White on white needs the second sheet under it, or it disappears." />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <Sheet tape tilt={-0.8}><h3 className="pp-h3">Taped sheet</h3><p className="pp-small mt-2">The default card.</p></Sheet>
          <Sheet tone="cream" tape="left" tilt={0.6}><h3 className="pp-h3">Cream sheet</h3><p className="pp-small mt-2">Tape on the left.</p></Sheet>
          <Sheet tone="ink" tilt={-0.5}><h3 className="pp-h3">Ink sheet</h3><p className="mt-2 text-[14px] text-[#BDB8AD]">Once on a page, at most.</p></Sheet>
        </div></Section>
      <Section tone="paper" seed={2}><div className="grid gap-14 lg:grid-cols-2"><div><SectionHead title="A band of torn paper" sub="Breaks a long page. Never two next to each other." /><div className="mt-10"><Steps items={[{ title: "Tell us what to build", body: "One line is enough." }, { title: "We build it", body: "Finished work, not a sample." }, { title: "You use it", body: "Then you decide if you want more." }]} /></div></div>
        <Sheet><Ticks items={["What is included", "Every reply handled", "A report you can read in two minutes"]} /><div className="mt-6"><Ticks no items={["Ad spend", "Your own software seats"]} /></div><div className="mt-7 flex items-center gap-4"><Tag>Tag</Tag><Tag tone="red">Red tag</Tag><Stamp>Booked</Stamp></div></Sheet></div></Section>
      <Section width="mid"><PaperTable label="Example table"><table><thead><tr><th>Words</th><th>Microsoft inbox rate</th><th>Google inbox rate</th></tr></thead><tbody><tr><td>58</td><td>89.8%</td><td>79.6% to 98.5%</td></tr><tr><td>173</td><td>0.0%</td><td>79.6% to 98.5%</td></tr></tbody></table></PaperTable></Section>
      <Section width="text"><Prose><h2>Prose for articles and legal pages</h2><p>Long text sits at eighteen pixels with a comfortable line. Links look <a href="/blog/">like this</a>.</p><ul><li>One</li><li>Two</li></ul><blockquote>A callout is a piece of cream paper.</blockquote></Prose></Section>
      <Section width="mid"><Frame src="/images/email-thread-1.png" alt="A reply thread" width={900} height={500} tape tilt={-0.6} caption="A picture on a white frame with a caption." /></Section>
      <Section tone="ink" width="mid" seed={5}><Quote by="Martijn Versteeg" role="Group Effort">I don&apos;t need to worry about anything.</Quote><div className="mt-8"><Btn href="/#results-section" plain>See the results</Btn></div></Section>
      <Section width="text"><SectionHead title="Questions" align="center" /><div className="mt-8"><Faq items={[{ q: "Is there a contract?", text: "No. Month to month, cancel any time." }, { q: "What is the free first build?", text: "One finished piece of work made for your company." }]} /></div></Section>
      <FinalCta />
    </PaperShell>
  );
}
