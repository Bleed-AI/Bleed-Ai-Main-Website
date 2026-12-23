import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata = genMeta({
  title: "The BleedAI client app",
  description:
    "Every BleedAI client gets a private space at app.bleedai.com to see the work we do for them and its results, with read-only connections they choose.",
  path: "/client-app",
  noindex: true,
});

const CONTACT_EMAIL = "contact@bleedai.com";

export default function ClientAppPage() {
  return (
    <main className="bai relative overflow-x-clip">
      <Navigation />

      <section className="relative pt-12 pb-24 lg:pt-16 lg:pb-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-white/85">
          <div className="mb-10">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight mb-3">
              The BleedAI client app
            </h1>
          </div>

          <div className="prose-legal space-y-8 text-[15px] leading-[1.75]">
            <p>
              Every BleedAI client gets a private space at app.bleedai.com
              where they see everything we do for them: the plan and services
              they bought, every article, post and campaign we make (to approve
              or change), the meetings booked, and the results.
            </p>

            <p>
              <strong>Connections.</strong> A client can connect the tools
              their results live in, so their space shows real numbers instead
              of our reports:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Google Calendar</strong> (read only): the meetings we
                booked for them, and no follow-up to anyone who has already
                booked.
              </li>
              <li>
                <strong>Google Search Console</strong> (read only): whether the
                articles we write are indexed, and the searches, clicks and
                positions they earn.
              </li>
              <li>
                <strong>Google Analytics</strong> (read only): the visits our
                work brings, including visits from AI assistants such as
                ChatGPT and Perplexity.
              </li>
              <li>Also LinkedIn, Calendly and Slack.</li>
            </ul>

            <p>
              Every connection is the client&apos;s choice, read only, and can
              be removed from the app at any time. How we handle Google data:{" "}
              <a
                href="https://bleedai.com/privacy-policy"
                className="text-[#ff6b67] hover:underline"
              >
                Privacy policy
              </a>
              .
            </p>

            <p>
              Questions:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#ff6b67] hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
