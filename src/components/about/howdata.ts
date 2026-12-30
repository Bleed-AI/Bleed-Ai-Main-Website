// "Who does what" on /about/: three pieces of work from start to finish and whose hands each step is in.
// Every step is how we work today (campaign-master sprint-2027-01/research/D-service-truth.md, section 2b "What needs a person").
// Change a step only when the work itself changes. No em or en dashes.
export type Who = "you" | "us" | "agents";
export const LANES: { id: Who; name: string; line: string }[] = [
  { id: "you", name: "You", line: "say what's true, and yes or no" },
  { id: "us", name: "One of us", line: "decides what's worth making" },
  { id: "agents", name: "Our AI", line: "finds, drafts, checks and counts" },
];
export const WORK: { id: string; tab: string; done: string; steps: [Who, string][] }[] = [
  {
    id: "article", tab: "An article", done: "live on your site",
    steps: [
      ["agents", "Find a question where AI names a rival, not you"],
      ["agents", "Read the sources, pull the numbers"],
      ["us", "Pick the angle"],
      ["agents", "Draft it, every claim linked to its source"],
      ["us", "Check the sources and read it on a phone"],
      ["you", "Approve it, or say what's off"],
      ["agents", "Ask the assistants again next month"],
    ],
  },
  {
    id: "email", tab: "An email to a buyer", done: "a call in your calendar",
    steps: [
      ["you", "Name the buyer you want"],
      ["agents", "Find the companies and the right person"],
      ["us", "Read a sample, throw out what doesn't fit"],
      ["agents", "Look each one up, draft the emails"],
      ["you", "Read them before the first one goes out"],
      ["agents", "Send, answer email replies, follow up"],
      ["you", "Take the call"],
    ],
  },
  {
    id: "post", tab: "A LinkedIn post", done: "in your buyers' feed",
    steps: [
      ["us", "Ask you questions for 30 minutes"],
      ["you", "Tell us what only you know"],
      ["agents", "Pull out the stories"],
      ["agents", "Write and design the posts"],
      ["you", "Approve, or say what to change"],
      ["agents", "Post it, on you or your company page"],
      ["agents", "Count what worked, draft more of that"],
    ],
  },
];
