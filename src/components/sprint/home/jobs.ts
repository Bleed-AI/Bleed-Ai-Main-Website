/**
 * The thirty jobs. Every one is work we do today, checked against campaign-master
 * clients/bleedai/strategy/sprint-2027-01/research/D-service-truth.md (30 Dec 2026).
 * `real` is something that happened: it only carries a line with a row in PROOF-AND-CREDIBILITY.md or PROOF-COMMENT-FACTS.md.
 * Do not add a job we have not done, and do not add a number without its row (list with sources: pages/home.md).
 */
export type Way = "outbound" | "authority" | "ai" | "inbound" | "all";
export type Job = { id: string; name: string; does: string; way: Way; real?: string };

export const JOBS: Job[] = [
  { id: "list", way: "outbound", name: "List researcher", does: "Finds the companies that fit, then the one person there who would buy.", real: "One database knew the right person at 40 of 60 companies. We used three, and found 47." },
  { id: "check", way: "outbound", name: "Address checker", does: "Checks every address before anyone writes to it.", real: "1,094 addresses came back for people who had just changed jobs. 419 were still at the old company." },
  { id: "inbox", way: "outbound", name: "Inbox engineer", does: "Sets up the sending domains, warms them and watches their health, so your own domain stays out of it." },
  { id: "email", way: "outbound", name: "Email writer", does: "Short emails, written to one person.", real: "At 153 words, 3% reached Outlook inboxes. We cut it to 54 words and 85% got in." },
  { id: "test", way: "outbound", name: "Test analyst", does: "Runs one honest test at a time and keeps the winner.", real: "24 clean tests so far, on about 37,000 people." },
  { id: "reply", way: "outbound", name: "Reply rep", does: "Answers the emails that come back. This one is Penn, you meet him below." },
  { id: "follow", way: "outbound", name: "Follow-up chaser", does: "Comes back to people who went quiet, with something new each time.", real: "Someone asked what it would cost, then went quiet. We sent a small calculator with their numbers in it." },
  { id: "meet", way: "outbound", name: "Meeting booker", does: "Agrees a time and puts the call in your calendar." },
  { id: "linkedin", way: "outbound", name: "LinkedIn rep", does: "Invites the same buyers on LinkedIn and starts the conversation." },
  { id: "old", way: "outbound", name: "Old leads rep", does: "Cleans the list you already have and writes to the people who went cold." },
  { id: "post", way: "authority", name: "LinkedIn writer", does: "Posts for the founder and for the company page, each in its own voice." },
  { id: "carousel", way: "authority", name: "Carousel designer", does: "Turns one idea into slides people swipe to the end." },
  { id: "schedule", way: "authority", name: "Post scheduler", does: "You say yes, it goes out at the right hour." },
  { id: "script", way: "authority", name: "Film writer", does: "One idea, ninety seconds, funny if it can be.", real: "22 of our own films are finished and approved." },
  { id: "animate", way: "authority", name: "Film animator", does: "Draws the scene and moves the paper, frame by frame." },
  { id: "sound", way: "authority", name: "Sound editor", does: "Every knock, rip and door, on the right frame." },
  { id: "cut", way: "authority", name: "Video cutter", does: "The same film, tall for LinkedIn and phones, wide for YouTube and your site." },
  { id: "research", way: "ai", name: "Article researcher", does: "Finds the question your buyers ask and nobody has answered well." },
  { id: "article", way: "ai", name: "Article writer", does: "The page that answers it, on your own site.", real: "We sent a client one finished article. It was on their blog the next day." },
  { id: "chart", way: "ai", name: "Chart maker", does: "Draws the number, so a person gets it and an assistant can quote it." },
  { id: "fact", way: "ai", name: "Fact checker", does: "Every claim gets a source, or it goes.", real: "We held back 68 emails because one line in them was only mostly true." },
  { id: "aicheck", way: "ai", name: "AI answer checker", does: "Asks four assistants the 20 questions your buyers ask, every month.", real: "We read 400 AI answers for one study of our own." },
  { id: "rival", way: "ai", name: "Rival watcher", does: "Tells you where a rival is named and you are not." },
  { id: "site", way: "ai", name: "Site checker", does: "Finds what stops an assistant reading your site, and lists the fixes." },
  { id: "listing", way: "ai", name: "Listing writer", does: "Rewrites your marketplace and directory pages so the right search finds you.", real: "One client's listing went from outside the top 72 to first for one search, in a week." },
  { id: "chase", way: "ai", name: "Citation chaser", does: "Asks the sites AI quotes to add you, and asks again." },
  { id: "page", way: "inbound", name: "Page designer", does: "One page, one goal, one button." },
  { id: "calc", way: "inbound", name: "Calculator builder", does: "A small tool your buyer uses, then leaves an email to keep." },
  { id: "guide", way: "inbound", name: "Guide writer", does: "Something worth asking for, sent to everyone who asks." },
  { id: "report", way: "all", name: "Report writer", does: "One page a month: what ran, what came back, what we move." },
];
