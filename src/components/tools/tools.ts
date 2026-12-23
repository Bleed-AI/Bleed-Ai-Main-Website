/** The free tools that run in a frame. Address, title and description are the ones search engines already know. */
export type Tool = { id: string; app: string; name: string; on: string; title: string; description: string; sub: string; gives: string[]; next: { line: string; href: string; label: string } };

export const TOOLS: Tool[] = [
  {
    id: "b2b-icp-builder", app: "icp-list-builder", name: "B2B ICP builder", on: "ICP builder",
    title: "B2B ICP Builder for Apollo and Prospeo | Free Tool",
    description: "Build a B2B ICP for Apollo and Prospeo. Get firmographics, technographics, buying signals, and decision-maker titles from your website.",
    sub: "Type in your website. It writes down who you should be selling to, in the fields Apollo and Prospeo ask for.",
    gives: ["Company size, industry and place", "The software they are likely to run", "Signs that they need you now", "The job titles that sign"],
    next: { line: "A profile is the first step. Then somebody has to find the people in it.", href: "/services/buyer-list/", label: "See how we build a list" },
  },
  {
    id: "cold-email-domain-calculator", app: "cold-email-domain-calculator", name: "Cold email domain calculator", on: "domain calculator",
    title: "Cold Email Domain Calculator | Free Setup Tool",
    description: "Enter your monthly outreach volume and get your exact domain count, inbox setup, warmup timeline, and DNS records with 2026 pricing.",
    sub: "Say how many emails you want to send a month. It works out how many domains and inboxes that takes, so your main domain stays out of it.",
    gives: ["How many domains and inboxes", "A warm-up plan before you send", "The DNS records to set", "What it costs to run"],
    next: { line: "Domains keep you out of trouble. Length decides whether Outlook lets you in.", href: "/blog/cold-email-length-microsoft-spam/", label: "Read the length test" },
  },
  {
    id: "cold-email-generator", app: "cold-email-generator", name: "Cold email generator", on: "generator",
    title: "Cold Email Generator | Signal-Based Free Tool",
    description: "Enter your business and a buying signal. Get a ready-to-send cold email built around that specific trigger, not a template. Free tool by BleedAI.",
    sub: "Tell it what you sell and one true thing about the person you are writing to. It writes the email around that.",
    gives: ["A subject line", "An opener about them", "A short body", "One question at the end"],
    next: { line: "Keep it short. In our test the 54 word version reached most Outlook inboxes and the 173 word one reached none.", href: "/blog/cold-email-length-microsoft-spam/", label: "Read the length test" },
  },
  {
    id: "cold-email-spam-checker", app: "cold-email-spam-checker", name: "Cold email spam checker", on: "spam checker",
    title: "Cold Email Spam Checker | Free 100-Point Audit",
    description: "Paste your cold email for an instant 100-point spam score. Find every spam trigger, AI flag, and copy weakness with exact fixes. Free tool.",
    sub: "Paste the email you are about to send. It marks the words and habits that get mail filtered, and says how to fix each one.",
    gives: ["A score out of 100", "The words to take out", "What reads like a machine wrote it", "A fix for every point it takes off"],
    next: { line: "A checker reads the words. Only a real send shows where the email lands, so we test that too.", href: "/blog/cold-email-length-microsoft-spam/", label: "See what we found" },
  },
];
