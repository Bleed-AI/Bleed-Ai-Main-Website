// The free first build: the words of /free-build/ (and the old /trial/ address) in one place.
// Rulings (campaign-master clients/bleedai/strategy/direction-2026-12/DECISIONS.md): #18 #33 the offer is the free build,
// "Get your first build free", never "2 free weeks" or "trial"; #75 (2026-12-17) the live site is revised in place.
// No em or en dashes anywhere in this file.

export const FREE_BUILD_PAGE = {
  headline: "Get your first build",
  headlineEm: "free.",
  sub: "Tell us who you are and what you want built. We make one finished thing for your company before you pay us anything. No clock, no card.",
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
    "A first list of 50 buyers with two emails",
    "A competitor gap report",
    "Not sure, you pick",
  ],
  submit: "Send it to the team",
  sending: "Sending",
  doneTitle: "Got it. The team is on it.",
  doneBody:
    "Taha or someone on the team writes back within one working day with what we will build for you and when. No reply by then? Check the email you typed, or send the form again.",
  replyLine: "A person on the team writes back within one working day to say what we will build and when it lands.",
  doneCall: "Want to talk first? Book 15 minutes with Taha",
  privacy: "We use your details only to make your build and talk to you about it.",
  afterTitle: "What happens after you send it",
  after: [
    { name: "We build it", body: "One finished thing, made for your company, sent to you." },
    { name: "Changes if you want them", body: "Reply with what you'd change and we change it. No call needed." },
    { name: "Then one ask", body: "If you liked it, we ask you for a short review." },
    { name: "Then you decide", body: "Want another? Tell us what to build next. Want it every month, we talk about a plan. Either way the build is yours." },
  ],
};
