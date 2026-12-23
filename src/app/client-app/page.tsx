import PaperShell from "@/components/paper-sub/PaperShell";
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
    <PaperShell>
      <section className="ps-hero ps-wrap ps-last">
        <div className="ps-narrow">
          <h1 className="ps-h1 mb-10">The BleedAI client app</h1>

          <div className="ps-prose">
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
            <ul>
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
              <a href="https://bleedai.com/privacy-policy" className="ps-a">
                Privacy policy
              </a>
              .
            </p>

            <p>
              Questions:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="ps-a">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </section>
    </PaperShell>
  );
}
