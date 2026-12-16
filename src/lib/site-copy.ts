// The words of the service-company site (homepage, /team, /healthtech, /free-build, the month blocks).
// ONE file so the words can be read and changed in one place (Taha 2026-12-16, website rebuild,
// campaign-master clients/bleedai/strategy/direction-2026-12/website-16dec/).
//
// Rulings this file carries (campaign-master clients/bleedai/strategy/direction-2026-12/DECISIONS.md):
//  #39 the headline stays word for word; the line under it may be tuned, the headline may not.
//  #18 #33 the offer is the free build: "Get your first build free". Never "2 free weeks", "trial" or "pieces".
//  #30 read as a service company: people do the work; no pricing tables, no "sign up".
//  #40 the personas appear on the team page as team members (Elara Lioren).
//  Proof only from clients/bleedai/PROOF-AND-CREDIBILITY.md. Never "a person checks every piece" (not true);
//  the true line is "you approve every piece before it goes live". Never promise a mention by a date.
//  No em or en dashes anywhere in this file.

export const FREE_BUILD = {
  href: "/free-build/",
  label: "Get your first build free",
  short: "Get your first build free",
};

export const TAHA_CALL = {
  href: "https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial",
  label: "Or book 15 minutes with Taha",
};

export const HERO = {
  headline: "The last marketing team you'll ever hire.",
  sub: "Your buyers ask ChatGPT who to shortlist before they talk to sales. We do the work to get you into that answer, onto LinkedIn and into their inbox.",
  support: "A small team and the AI agents we built, doing marketing for B2B companies every month. You approve every piece before it goes live.",
  buildGloss: "One finished article, report, post or buyer list for your company. Free, no card.",
  proof: "Rated 5.0 on Upwork, Clutch and TechReviewer",
};

export type Person = {
  id: string;
  name: string;
  role: string;
  /** What they do for a client, one line. */
  forYou: string;
  /** Longer line for /team. */
  bio: string;
  photo: string;
  linkedin?: string;
  ai?: boolean;
};

export const TEAM: Person[] = [
  {
    id: "taha",
    name: "Taha Anwar",
    role: "Founder",
    forYou: "Builds your plan and runs your monthly call",
    bio: "Taught AI, computer vision and machine learning to more than a million students before starting BleedAI. He builds every client's plan, runs the kickoff and the call every month, and writes the playbooks the team works from.",
    photo: "/images/team/taha-anwar.webp",
    linkedin: "https://www.linkedin.com/in/taha-outbound/",
  },
  {
    id: "sophiya",
    name: "Sophiya Imran",
    role: "Growth and brand strategist",
    forYou: "Your content, your voice and your month",
    bio: "Owns how your company sounds. She shapes the topics for your articles and LinkedIn posts, sets the voice your work is written in, and keeps your month on track.",
    photo: "/images/team/sophiya-imran.webp",
    linkedin: "https://www.linkedin.com/in/sophiya-imran/",
  },
  {
    id: "shahwaiz",
    name: "Shahwaiz Mustafa",
    role: "AI automation and infrastructure",
    forYou: "Your sending setup and LinkedIn tools",
    bio: "Builds and runs the machinery: sending domains that keep your own domain safe, the LinkedIn tools, and the automations that move your work from draft to live.",
    photo: "/images/team/shahwaiz-mustafa.webp",
    linkedin: "https://www.linkedin.com/in/shahwaiz-mustafa-91b9bb219/",
  },
  {
    id: "elara",
    name: "Elara Lioren",
    role: "Sales and marketing specialist",
    forYou: "Your outreach and the conversations it starts",
    bio: "Works your outreach: the buyers on your list, the emails that go to them, and the follow ups that turn a reply into a call on your calendar.",
    photo: "/images/team/elara-lioren.webp",
    linkedin: "https://www.linkedin.com/in/elara-lioren-a57667338/",
  },
  {
    id: "penn",
    name: "Penn",
    role: "Our AI assistant",
    forYou: "Answers at any hour and makes small changes on the spot",
    bio: "Penn is AI, and always says so. He answers replies and small requests at any hour: change a post, find a file, explain a date. Anything that needs judgement goes straight to Taha and the team.",
    photo: "/images/penn/face-waving.webp",
    ai: true,
  },
];

export const PROOF_STRIP = [
  "Month to month, no contract",
  "85+ client campaigns across 12+ industries",
  "You own everything we build",
];

export const PROBLEM = {
  title: "Your buyers ask AI first. Are you in the answer?",
  body: "Before a buyer books a demo, they ask ChatGPT, Claude or Perplexity who to look at. The answer names a few companies. If you are not one of them, that buyer may never reach you.",
  exampleLabel: "Example of what a buyer sees",
  exampleQuestion: "Which accounts payable software should a 50 person company use?",
  exampleAnswer: ["A rival you know", "A rival you don't", "A third rival"],
  exampleMissing: "Your company: not named",
  studyNumber: "14 of 80",
  studyLine: "We asked four AI assistants 20 buyer questions. Even the most named provider showed up in only 14 of the 80 answers.",
  studyMove: "And the names move: of 341 providers named on 3 November, 146 were named again on 11 November. That is why the work is monthly.",
  studyLink: "/blog/ai-search-citation-study-2026/",
  studyLinkLabel: "Read the study",
};

export const STEPS = {
  title: "Four kinds of work, one team.",
  intro: "What AI says about you, what buyers see on LinkedIn and who hears from you are one job, so we run them as one plan and each part feeds the next.",
  items: [
    { name: "Checked", service: "AI answer check", body: "Every month we ask ChatGPT, Claude, Perplexity and Google AI the questions your buyers ask. You see who gets named and which pages the answers came from." },
    { name: "Written", service: "Articles and LinkedIn posts", body: "Articles for your site that answer those questions, and LinkedIn posts in your founder's voice. You approve every piece before it goes live." },
    { name: "Pitched", service: "Get cited", body: "We reach the people who run the lists and review pages the assistants quote, and make the case for including you." },
    { name: "Reached", service: "Outreach", body: "We take the work to the right buyers on LinkedIn and by email and handle the replies, so being seen turns into conversations." },
  ],
};

export const BUILD = {
  title: "Your first build is on us.",
  body: "Tell us what you want built. We make one finished thing for your company, free, before you pay us anything. No clock, no card.",
  choicesTitle: "What a first build can be",
  choices: [
    "Who ChatGPT names for your buyers' questions, and the article that closes the worst gap",
    "An article for your site, sourced and ready to publish",
    "A LinkedIn post in your founder's voice, with a short video",
    "A first list of 50 of your buyers, with two emails written",
    "A competitor gap report: where your rivals show up and you don't",
  ],
  afterTitle: "What happens after",
  after: [
    { name: "We build it", body: "One finished thing, made for your company, sent to you." },
    { name: "15 minutes with Taha", body: "What you're working on, what worked, what didn't. Questions, not a pitch." },
    { name: "Your second build", body: "Shaped by that call, in your hands within 48 hours." },
    { name: "Then you decide", body: "If it's useful, we talk about a monthly plan. If not, you keep both builds." },
  ],
};

export const TEAM_SECTION = {
  title: "Real people do the work. Penn keeps it moving.",
  body: "A small team and Penn. You will know each of us by name, and you can always reach Taha.",
  link: "Meet the team",
};

export type ServiceMonths = {
  id: string;
  /** The service page this belongs to. */
  slot: string;
  name: string;
  oneLine: string;
  months: { label: string; body: string }[];
  notPromised: string;
};

export const SERVICE_MONTHS: ServiceMonths[] = [
  {
    id: "ai-check",
    slot: "ai-search",
    name: "AI answer check",
    oneLine: "The scoreboard: who AI names for your buyers' questions.",
    months: [
      { label: "Month 1", body: "We agree your 20 buyer questions and ask them on ChatGPT, Claude, Perplexity and Google AI. You get the baseline: who is named, which pages the answers used, and a fix list for your site." },
      { label: "Month 2", body: "The same questions, asked again. A one page report on what moved, and the fix list updated with what we did about it." },
      { label: "Month 3", body: "Three readings side by side, so you see a trend instead of a guess. It decides next month's articles and outreach." },
    ],
    notPromised: "We never promise you will be named by a date. The assistants decide; we show you exactly what changed.",
  },
  {
    id: "articles",
    slot: "articles",
    name: "Articles",
    oneLine: "The fix: answers to your buyers' questions, on your own site.",
    months: [
      { label: "Month 1", body: "We pick the questions from your baseline where a rival is named and you are not. Your first articles arrive as drafts with sources, for your approval, ready to publish." },
      { label: "Month 2", body: "More articles, each aimed at one buyer question. We check each one is indexed and readable by the AI crawlers." },
      { label: "Month 3", body: "We see which articles get found and cited, and aim the next ones at the gaps that are left." },
    ],
    notPromised: "No ranking or citation by a date. Every claim in an article carries its source, and you approve it first.",
  },
  {
    id: "cited",
    slot: "citations",
    name: "Get cited",
    oneLine: "The other pages: the lists and reviews AI quotes.",
    months: [
      { label: "Month 1", body: "We find the roundups, best-of lists and review pages the assistants quote for your category, and who writes each one." },
      { label: "Month 2", body: "Pitches go to those writers in your name, each with a real reason to include you, and a follow up on every page." },
      { label: "Month 3", body: "We track which pages added you, drop the dead ends and move to the next set." },
    ],
    notPromised: "No listing is guaranteed. Some writers say no and some ask to be paid; we tell you which, and you decide.",
  },
  {
    id: "linkedin",
    slot: "linkedin-posts",
    name: "LinkedIn posts",
    oneLine: "The face: your founder, seen by buyers every week.",
    months: [
      { label: "Month 1", body: "A kickoff on your voice and topics. Your first posts come as ideas, then drafts with images or carousels. Approve or change them by text or voice." },
      { label: "Month 2", body: "Posts every week, with up to two short videos a month. We publish your approved posts for you and watch what your buyers react to." },
      { label: "Month 3", body: "We keep what works, drop what doesn't, and point the posts at the questions your buyers are asking AI." },
    ],
    notPromised: "No follower counts or viral posts promised. You get a steady, recognisable presence in your own voice.",
  },
  {
    id: "outreach",
    slot: "email-campaign",
    name: "Outreach",
    oneLine: "The right buyers: email and LinkedIn, replies handled.",
    months: [
      { label: "Month 1", body: "We build a list of buyers from the signals your best customers showed, write the emails with you, and set up separate sending domains so your own domain stays safe. First sends go out once the new inboxes are warm." },
      { label: "Month 2", body: "Emails go out every week and every reply is handled for you. Interested buyers are booked onto your calendar. Replies typically start 2 to 3 weeks after launch." },
      { label: "Month 3", body: "We read which messages and which buyers reply, swap the weak angle and top up the list." },
    ],
    notPromised: "No number of meetings promised. You see every reply and every call as it happens.",
  },
];

export const PROOF = {
  title: "What the work has done",
  story: {
    label: "A free build that became a paying client",
    title: "One article, put live the next day.",
    body: "In December 2026 we sent a health software company one finished article about their own category, free. They put it live on their own blog the next day, with their own edits. The day after that, they paid for month one.",
    note: "We keep clients unnamed until they tell us we can name them.",
  },
  quotesLabel: "From our outbound work, where we started",
  quotes: [
    { text: "From a 40% spam rate to near-zero. The technical understanding Taha brings to cold email is genuinely unlike any other agency I've used.", who: "Ahmad Jabbir", where: "TEDx speaker and coach" },
    { text: "1st confirmed ticket sale through you! The conference sold out, 150 attendees from 10+ countries.", who: "Martijn Versteeg", where: "Group Effort" },
    { text: "Great job on the emails boss. I have a letter of intent coming from a big player!", who: "John Speights", where: "JAMS Media" },
  ],
};

export const DOORS = {
  healthtech: {
    title: "Selling software to clinics and health systems?",
    body: "We wrote a page for you: what health buyers ask AI, and how we get your product into the answer.",
    link: "See the healthtech page",
    href: "/healthtech/",
  },
  outbound: {
    title: "Only want outbound?",
    body: "We still run cold email on its own: the list, the copy, the sending setup and every reply.",
    link: "See outbound",
    href: "/services/email-campaign/",
  },
};

export const FAQ = [
  {
    q: "What do I get each month?",
    a: "One plan built around one goal, like being named when your buyers ask AI. Inside it: the monthly AI answer check, articles for your site, LinkedIn posts, outreach to the pages AI quotes, and emails to the right buyers. You see every piece before it goes live and approve it, or ask for changes.",
  },
  {
    q: "Who do I talk to?",
    a: "Taha, our founder, on the kickoff call and a call every month. The team in your shared channel or by email. Penn, our AI assistant, at any hour for small changes; anything bigger goes to Taha and the team.",
  },
  {
    q: "What does it cost?",
    a: "Plans are built around your goal and usually run $2,500 to $4,000 a month. Your first build is free, and you see the plan and its price before you pay anything.",
  },
  {
    q: "Why is the first build free?",
    a: "Because a finished piece made for your company shows what we do better than any pitch. You keep it either way. If it is useful, we talk about a plan; if not, that is the end of it.",
  },
  {
    q: "Is there a contract?",
    a: "No. Month to month. You own everything we build: the articles, the posts, the lists and the sending domains.",
  },
  {
    q: "How much of my time does it take?",
    a: "About 10 minutes a week to approve work, plus the monthly call.",
  },
  {
    q: "Will it read like AI wrote it?",
    a: "It starts from your kickoff call, your own posts and your site, not a template. Every claim carries its source, and nothing goes live in your name until you approve it.",
  },
  {
    q: "Is Penn a person?",
    a: "No. Penn is our AI assistant, and he always says so. He handles replies and small requests fast and passes anything that needs judgement to a person on the team.",
  },
];

export const CLOSE = {
  title: "Tell us what to build first.",
  body: "One finished thing for your company, free. Then 15 minutes with Taha, and a second build shaped by what you told him.",
};

/** Penn's one-line notes as the visitor scrolls the homepage. Penn is always labelled as AI. */
export const PENN_NOTES: Record<string, { mood: string; line: string }> = {
  hero: { mood: "waving", line: "Hi, I'm Penn. I'll walk down the page with you." },
  problem: { mood: "thinking", line: "This is where your buyers start now." },
  steps: { mood: "reading", line: "Four kinds of work, one team behind them." },
  build: { mood: "happy", line: "This part is free. Really." },
  team: { mood: "proud", line: "These are the people I pass the big things to." },
  months: { mood: "reading", line: "Pick a service to see its first three months." },
  proof: { mood: "proud", line: "Real work, kept honest." },
  faq: { mood: "thinking", line: "Once you're a client, ask me anything at any hour. I pass the big things to the team." },
  close: { mood: "celebrating", line: "Tell us what to build. I'll be here." },
};

export const HEALTHTECH = {
  eyebrow: "For healthtech software companies",
  headline: "When a clinic asks ChatGPT, is your product named?",
  sub: "A done-for-you marketing team for healthtech: articles AI can quote, posts in your founder's voice, and outreach to the clinics and health systems that look like your best customers.",
  forTitle: "Who this is for",
  forBody: "Software companies that sell to clinics, practices and health systems, roughly 10 to 200 people, in a crowded category where a rival already shows up in the answers.",
  exampleQuestion: "Which EHR integrations should a multi-location physical therapy practice look for?",
  whyTitle: "Why health buyers are different",
  why: [
    { name: "They shortlist before they talk to sales", body: "A practice manager or a health system buyer asks AI to compare tools long before a demo. The shortlist is often set by then." },
    { name: "They punish loose claims", body: "Every claim in your articles carries its source. You approve every piece. We never write medical advice." },
    { name: "They check the founder", body: "Buyers and the people who write the best-of lists look up the founder. Your LinkedIn has to show someone who knows the work." },
  ],
  planTitle: "What the plan covers",
  plan: [
    { name: "Monthly AI answer check", body: "20 questions your buyers really ask, on four assistants: who is named, and which pages the answers used." },
    { name: "Articles for your site", body: "Each one answers a question where a rival is named and you are not, with sources." },
    { name: "LinkedIn posts in the founder's voice", body: "Weekly posts, published for you once you approve them." },
    { name: "Get cited", body: "Outreach to the roundups and review pages the assistants quote for your category." },
    { name: "Outreach to the right buyers", body: "LinkedIn and email to the clinics and health systems that match your best customers, replies handled." },
  ],
  priceLine: "Plans like this usually run $2,500 to $4,000 a month, month to month. Your first build is free.",
  monthTitle: "Month one, by day",
  month: [
    { day: "Day 1", body: "Kickoff call with Taha. Your 20 buyer questions agreed. Your first posts to approve." },
    { day: "Day 2", body: "First answers in: who AI names for your questions today. Your first post live." },
    { day: "Day 4", body: "Your first article to approve." },
    { day: "Day 8", body: "The full baseline report and fix list. The pages to get named on. Your first buyer list to review." },
    { day: "Day 9", body: "Your first article live. Outreach to list owners starts." },
    { day: "Day 15", body: "The next set of posts and the email copy to approve." },
    { day: "Week 3 to 4", body: "First emails out, once your new sending domains are warm, on dates we agree with you." },
    { day: "Day 24", body: "The same questions asked again, a one page report, and your monthly call: what moved and what changes next." },
  ],
  storyTitle: "It started with one article",
  notTitle: "What we will not do",
  not: [
    "Promise you will be named by a date. The assistants decide; we show you what changed.",
    "Touch patient data. We work on your marketing, never your product's data.",
    "Publish or send anything in your name before you approve it.",
  ],
};

export const TEAM_PAGE = {
  headline: "The people behind your marketing.",
  sub: "We are a small team. We built our own AI agents to move fast, and people make the calls. Every client gets a kickoff call with Taha and a call every month.",
  howTitle: "How we work with you",
  how: [
    { name: "A kickoff call with Taha", body: "Before any work starts: what you sell, who buys it and what you want this to do." },
    { name: "A shared channel", body: "Write to us in Slack or by email and someone on the team answers within one working day." },
    { name: "A call every month", body: "What moved, what did not, and what changes next month. Included in your plan." },
    { name: "You approve everything", body: "Nothing is published or sent in your name until you say yes." },
  ],
};

export const FREE_BUILD_PAGE = {
  headline: "Get your first build free.",
  sub: "Tell us who you are and what you want built. We make one finished thing for your company before you pay us anything.",
  fields: {
    name: "Your name",
    email: "Work email",
    website: "Your website",
    want: "What should we build first?",
    note: "Anything we should know? (optional)",
  },
  wants: [
    "Who ChatGPT names for my buyers, and an article aimed at the biggest gap",
    "An article for our site",
    "A LinkedIn post with a short video",
    "A first list of buyers with two emails",
    "A competitor gap report",
    "Not sure, you pick",
  ],
  submit: "Send it to the team",
  sending: "Sending",
  doneTitle: "Got it. The team is on it.",
  doneBody: "Taha or someone on the team writes back within one working day with what we will build for you and when. No reply by then? Check the email you typed, or send the form again.",
  replyLine: "A person on the team writes back within one working day to say what we will build and when it lands.",
  doneCall: "Want to talk first? Book 15 minutes with Taha",
  privacy: "We use your details only to make your build and talk to you about it.",
};
