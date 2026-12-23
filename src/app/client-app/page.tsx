import { PaperShell, Prose } from "@/components/paper";
import AppWindow from "@/components/records/AppWindow";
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
      <div className="mx-auto grid max-w-[1152px] grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 px-5 pb-[clamp(88px,10vw,140px)] pt-[clamp(48px,7vw,92px)] sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]">
        <div data-doc="head" className="lg:col-start-1">
          <h1 className="pp-h1">The BleedAI client app</h1>
        </div>
        <div className="mx-auto w-full max-w-[520px] lg:sticky lg:top-[108px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start lg:pt-2">
          <AppWindow />
        </div>
        <div data-doc="body" className="lg:col-start-1">
          <Prose>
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
              <a
                href="https://bleedai.com/privacy-policy"
               
              >
                Privacy policy
              </a>
              .
            </p>

            <p>
              Questions:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </Prose>
        </div>
      </div>
    </PaperShell>
  );
}
