import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import { jakarta } from "../../blog/_paper/font";
import "../../home-light.css";
import "../../blog/_paper/paper-sub.css";

type Segment = {
  name: string;
  signal: string;
  who_signs: string;
  doors: string[];
  sample_rows: { company: string; signal: string; who: string }[];
};
type Industry = { title: string; buyers: string; segments: Segment[] };

const DIR = path.join(process.cwd(), "src/content/industries");

function getIndustry(slug: string): Industry | null {
  const file = path.join(DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as Industry;
}

export function generateStaticParams() {
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json")) : [];
  return files.map((f) => ({ slug: f.replace(/\.json$/, "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getIndustry(slug);
  return buildMeta({
    title: data?.title ?? "Industries",
    description: data ? `${data.title}. ${data.buyers}` : "Outbound built for your industry.",
    path: `/industries/${slug}`,
    // noindex during the rebuild review; switched on at go-live.
    noindex: true,
  });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getIndustry(slug);
  if (!data) notFound();

  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light ps relative overflow-x-clip">
        <Navigation light />

        <section className="ps-wrap ps-top ps-center">
          <div className="ps-chip">Industry</div>
          <h1 className="ps-h1" style={{ marginTop: 20 }}>{data.title}</h1>
          <p className="ps-lede">{data.buyers}</p>
          <a href="/free-build/" className="hl-btn" style={{ marginTop: 32 }}>
            Get your first build free
          </a>
        </section>

        <section className="ps-wrap" style={{ paddingTop: 24 }}>
          <div style={{ maxWidth: 1024, margin: "0 auto" }}>
            {data.segments.map((seg, idx) => (
              <div key={seg.name} className="ps-card ps-tape ps-seg">
                <div className="ps-seg-head">
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="ps-num">{idx + 1}</span>
                    <h2>{seg.name}</h2>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {seg.doors.map((d) => (
                      <span key={d} className="ps-chip">{d}</span>
                    ))}
                  </div>
                </div>

                <div className="ps-two">
                  <div className="ps-paper ps-box">
                    <div className="ps-k">We reach them when</div>
                    <div className="ps-v">{seg.signal}</div>
                  </div>
                  <div className="ps-paper ps-box">
                    <div className="ps-k">Who signs</div>
                    <div className="ps-v">{seg.who_signs}</div>
                  </div>
                </div>

                <div className="ps-rows">
                  <div className="ps-row hd">
                    <span>Company</span>
                    <span>Signal</span>
                    <span>Who signs</span>
                  </div>
                  {seg.sample_rows.map((r, i) => (
                    <div key={i} className="ps-row">
                      <span className="ps-blur">{r.company}</span>
                      <span>{r.signal}</span>
                      <span style={{ color: "#5B5B66" }}>{r.who}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How we work (shared) */}
        <section className="ps-wrap ps-sec">
          <div className="ps-card ps-how" style={{ maxWidth: 1024, margin: "0 auto" }}>
            <div>
              <h3>How we work these accounts</h3>
              <p>
                We run each account in passes across email, LinkedIn and direct mail over about 30 days,
                and an AI agent answers every reply. Follow-up is our job, not yours.
              </p>
            </div>
            <a href="/pass-system" className="hl-link" style={{ whiteSpace: "nowrap" }}>
              See the Pass System
            </a>
          </div>
        </section>

        {/* Bottom CTA (shared) */}
        <section className="ps-wrap ps-sec ps-end ps-center">
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <h2 className="ps-h2">Ready to reach your buyers?</h2>
            <p className="ps-lede">
              Outbound email is opening in small groups. Join the list and we tell you when your inboxes are ready. Or book a call to talk it through.
            </p>
            <div className="ps-btnrow" style={{ marginTop: 32 }}>
              <a href="/trial/?outcome=outbound" className="hl-btn">Join the outbound list</a>
              <a href="/book-call" className="hl-link">Book a call</a>
            </div>
          </div>
        </section>
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
