import type { CSSProperties } from "react";
import { Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import NoteBet from "../scenes/NoteBet";
import Invites, { PaperCrowd } from "../scenes/PaperCrowd";

const ID = "network-growth";
/** People in each group and the share who said yes; the red figures are counted from these. */
const POSTED = { people: 153, rate: 24.2 }, SILENT = { people: 63, rate: 11.1 };
const said = (g: { people: number; rate: number }) => Math.round((g.people * g.rate) / 100);
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="only of buyers" stack art={<Invites />}
        sub="150 to 200 invites a week from your own profile, to people on a list you said yes to. We ran it on ourselves first. One figure is one person." />

      <Section id="notes" width="mid">
        <SectionHead title="We sent two kinds of note. Which one got more yeses?" sub="For half of them we named something they had posted, if there was anything to name. The other half got one plain line." />
        <NoteBet />
      </Section>

      <Section id="lately" tone="paper" seed={11}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.18fr] lg:gap-20">
          <div>
            <SectionHead title="People who post say yes more often." sub="The two notes came out about even. So we looked again inside the personal group, and anyone who had posted something recently said yes more than twice as often as someone who hadn't." />
            <p className="mt-6 max-w-[560px] text-[17.5px] leading-[1.6]">So before we invite anybody, we check when they last posted. It is one campaign of ours, read on 1 October 2026, so treat it as a hint.</p>
          </div>
          <div className="rv grid grid-cols-[17fr_7fr] items-end gap-x-7 sm:gap-x-12" style={{ "--crowd": "#fff" } as CSSProperties}>
            <p className="text-[clamp(56px,7.6vw,98px)] font-bold leading-[.9] tracking-[-.055em] text-[#C4161C]">{POSTED.rate}%</p>
            <p className="text-[clamp(28px,3.5vw,45px)] font-bold leading-[.95] tracking-[-.05em]">{SILENT.rate}%</p>
            <p className="mb-6 mt-3 self-start text-[16.5px] leading-[1.45]">of {POSTED.people} people who had posted recently</p>
            <p className="mb-6 mt-3 self-start text-[16.5px] leading-[1.45]">of {SILENT.people} who hadn&apos;t</p>
            <PaperCrowd id="lately-a" total={POSTED.people} red={said(POSTED)} cols={17} seed={3} label={`${POSTED.people} figures, ${said(POSTED)} of them red.`} />
            <PaperCrowd id="lately-b" total={SILENT.people} red={said(SILENT)} cols={7} seed={5} label={`${SILENT.people} figures, ${said(SILENT)} of them red.`} />
          </div>
        </div>
      </Section>

      <Straight title="Before the first invite goes out."
        need={["Your profile connected, so every invite comes from you", "A yes on the list, and the names we should leave alone", "A profile that says what you do. People look before they accept"]}
        wont={["An acceptance rate. Ours was 20.8%. Yours depends on your market and on how your profile reads", "That a new connection is a lead. They can see your posts now, and the rest takes time", "Hundreds of invites on day one. We start slowly, build up over the first weeks and keep inside LinkedIn's weekly limit"]}
      />

      <Months id={ID} title="Slow for a few weeks, then steady." seed={15} />

      <GoesWith id={ID} title="Now give them something to read." line="A new connection can see what you post, so this belongs next to LinkedIn posts. If your network is mostly old classmates, recruiters and vendors, buyers never see your posts." />
      <Questions items={[
        { q: "Can this get my account restricted?", text: "LinkedIn limits how many invitations you can send and doesn't publish the number. We start slowly, build up over the first weeks and keep inside the weekly limit. Nobody outside LinkedIn can promise you more than that." },
        { q: "Do you write a note with every invite?", text: "Only if your account allows it. Without LinkedIn Premium a profile can send just a few invites with a note each month. In our own test a plain line did about as well as a personal one, so we put the work into the list." },
        { q: "What happens after someone accepts?", text: "Nothing pushy. They are in your network and your posts can reach them. If you want us to start a conversation too, that is LinkedIn outreach, a separate service." },
        { q: "Who picks the people?", text: "We build the list from who you sell to: the job, the kind of company, its size and the country. You go through it before the first invite, and we refresh it based on who accepts." },
      ]} />
    </ServiceShell>
  );
}
