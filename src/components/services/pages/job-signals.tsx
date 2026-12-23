import { Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import Cuttings from "../scenes/Cuttings";
import WantAds from "../scenes/WantAds";
import c from "./job-signals.module.css";

const ID = "job-signals";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="they change" art={<WantAds />}
        sub="A company that posts a job has just told everyone what it needs. We read those posts every week, keep the ones that point at what you sell, and write to them that same week." />

      <Section id="front-desk">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.12fr] lg:gap-20">
          <div>
            <SectionHead title="Best of all is a job your product already does." sub="For a dental software company we looked for UK practices hiring a receptionist or somebody for the front desk. In 30 days there were plenty." />
            <dl className={c.facts}>
              <div><dt>jobs posted</dt><dd>121</dd></div>
              <div><dt>employers that had just decided to pay for front desk help</dt><dd>105</dd></div>
              <div><dt>of those were independent</dt><dd>87</dd></div>
            </dl>
            <p className="sv-src">Our own count, October 2026.</p>
          </div>
          <Cuttings />
        </div>
      </Section>

      <Section id="week" tone="ink" seed={21}>
        <p className={c.said}>&ldquo;An open req is the one moment someone has already admitted the work is piling up.&rdquo;</p>
        <p className="pp-small mt-5">From an email we sent in October 2026. A req is an open job.</p>
        <ol className={c.week}>
          <li><b>We read what is new</b>Job posts and new hires from the past few days, for the titles we agreed with you.</li>
          <li><b>We throw most of it out</b>Wrong size, wrong country, a recruiter posting for somebody else. What is left gets a name: the person we should write to.</li>
          <li><b>They hear from you that week</b>By email or on LinkedIn, about the work behind the job.</li>
        </ol>
      </Section>

      <Straight title="What helps, and what a job ad can't tell you."
        need={["The job titles that mean somebody needs you. We come with a first list, you know it better", "Your yes on the messages before the first week goes out", "Time for a call when one of them bites. It is a now thing"]}
        wont={["That a job ad means they will buy. Some of them just want the person", "The same number every week. Some weeks are full and some are thin", "That nobody else noticed. The ad is public, so being quick and useful is what counts"]}
      />

      <Months id={ID} title="A fresh page every week." seed={18} />

      <GoesWith id={ID} title="The ad tells us when to write." line="Email and LinkedIn carry the message. A signal list adds the companies that show some other sign, for the weeks when the jobs page is thin." />
      <Questions items={[
        { q: "Isn't it strange to write to someone about their job ad?", text: "They posted it so people would read it. We write about the work behind the job and keep it short, and we don't pretend to be a candidate." },
        { q: "Which jobs count for me?", text: "It depends on what you sell. A receptionist, if you make dental software. A head of demand generation, if you make a marketing tool. We agree the titles in month one and later keep the ones that led to replies." },
        { q: "Do new hires count too?", text: "Yes. Somebody who has just started running sales or marketing is still choosing tools and suppliers, so we watch for those as well." },
        { q: "What does joining the outbound list mean?", text: "Outbound opens in small groups, because every client needs their own setup before the first message. Join, and we tell you when it is your turn." },
      ]} />
    </ServiceShell>
  );
}
