import { Section, SectionHead, Sheet, Stamp } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import CutStrip from "../scenes/CutStrip";

const ID = "citations";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="sites AI reads" stack art={<div className="mx-auto max-w-[1000px]"><CutStrip /></div>}
        sub="ChatGPT repeats what a few pages say. We find those pages, find the person who runs each one, and give them a good reason to add you." />

      <Section id="letter">
        <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Sheet tape tilt={-0.6} className="rv !p-7 sm:!p-10">
            <p className="text-[14.5px] text-[#6A6558]">To the editor of a list of AI search agencies</p>
            <p className="mt-1 text-[17px] font-semibold">A small B2B fit for your AI search roundup</p>
            <div className="mt-6 grid gap-4 text-[16.5px] leading-[1.65]">
              <p>Your roundup of agencies helping brands appear in AI search answers is the kind of list AI assistants cite when buyers ask who can help small B2B companies show up in ChatGPT, Perplexity and Google AI Overviews.</p>
              <p>BleedAI fits the small-B2B focus with done-for-you AI search visibility and other monthly marketing services; I can send a ready-to-paste blurb if useful.</p>
              <p>One relevant data point: in BleedAI&apos;s AI search study, 80 answers to 20 small-B2B buyer questions recommended 300+ providers, with no provider appearing in more than 14 answers. I can send the numbers if useful.</p>
            </div>
          </Sheet>
          <div>
            <SectionHead title="One of the 18 letters, as we sent it." sub="No template with a name dropped in. It says which question their page gets quoted for, and it hands them a number they can use whether or not they add us." />
            <dl className="mt-10 grid gap-6">
              {[["18", "editors written to"], ["4", "wrote back"], ["2", "pages list us today"]].map(([n, t], i) => (
                <div key={t} className="rv flex items-center gap-5">
                  <dt className="order-2 text-[17px]">{t}</dt>
                  <dd className="min-w-[64px] text-[44px] font-bold leading-none tracking-[-.03em]">{n}</dd>
                  {i === 2 && <span className="order-3 ml-2"><Stamp>Listed</Stamp></span>}
                </div>
              ))}
            </dl>
            <p className="sv-src">Counted 30 days after sending. Both of those came from a link swap: we link to a page of theirs from our own site.</p>
          </div>
        </div>
      </Section>

      <Months id={ID} title="How the first three months go." seed={12} />

      <Straight title="Who does what, and what nobody can promise."
        need={["A yes or a no on each letter before it goes out", "One or two things only you can say: a number, a result, a client who agrees to be named", "A page on your site that proves the claim, so an editor can check it"]}
        wont={["A number of placements. Editors decide, and some never answer", "That ChatGPT names you by a date. A mention on a page it reads gives it a reason, and nobody controls what it does with that", "A place we paid for behind your back. If a list wants money, you hear it first"]}
      />
      <GoesWith id={ID} title="A list needs somewhere to point." line="Editors link to an article with real numbers in it. The monthly AI search reading then shows if the answers move." />
      <Questions items={[
        { q: "Is this link building?", text: "It is close, but the target is different. We only write to pages that ChatGPT, Claude, Perplexity or Google's AI already quoted for your buyers' questions. A link from a page no assistant reads does not help here." },
        { q: "Do you pay for placements?", text: "Not without asking you. Plenty of lists sell their spots. When one does, you get the price and our opinion, and you decide." },
        { q: "How do you know which pages AI reads?", text: "We ask the assistants your buyers' questions with live search on and save every page they find and every page they show. For our own company that was 1,501 pages from 20 questions in November 2026." },
        { q: "What if a page says no?", text: "We leave them alone and move to the next one. New lists appear every month, and the ones that get quoted change too." },
      ]} />
    </ServiceShell>
  );
}
