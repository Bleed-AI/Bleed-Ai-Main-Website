// The five of us, one place for the words. Sources: campaign-master BUILD-BRIEF.md and the task of 2 January 2027; Penn's answer time:
// PROOF-AND-CREDIBILITY.md section 1c (2 min 18 s in the middle, 53 replies he sent alone, our own campaigns, 18 Nov 2026 to 1 Jan 2027).
// "(agent)" stands right behind both agents, always visible, same size. Nothing here may suggest that an agent is a person we employ.
// Photos of Sophiya and Shahwaiz: private preview only until both have said yes (DECISIONS S107). No em or en dashes.
export type Id = "taha" | "sophiya" | "shahwaiz" | "elara" | "penn";
export type Person = { id: Id; name: string; first: string; agent?: true; role: string; short: string; /** the same, for a phone */ tiny: string; says: string; line: string };
export const FIVE: Person[] = [
  { id: "taha", name: "Taha Anwar", first: "Taha", role: "Founder and engineer", short: "Founder, engineer", tiny: "Founder", says: "You meet me on the first call.", line: "Builds the system behind your work, and takes the first call himself. No sales rep in between." },
  { id: "sophiya", name: "Sophiya Imran", first: "Sophiya", role: "Strategy and the commercial side", short: "Strategy", tiny: "Strategy", says: "No post of ours goes out without my yes.", line: "Works out what we try next for you. Every post of ours needs her yes, Taha’s too." },
  { id: "shahwaiz", name: "Shahwaiz Mustafa", first: "Shahwaiz", role: "Client app, domains, inboxes", short: "App and inboxes", tiny: "App, inboxes", says: "I built your app. I watch your inboxes.", line: "Built the app where you say yes or no. Sets up the domains and inboxes your emails leave from." },
  { id: "elara", name: "Elara", first: "Elara", agent: true, role: "Finds buyers and reads up on them", short: "Finds your buyers", tiny: "Finds your buyers", says: "I read up on buyers before we write.", line: "Software. We gave it a name and a face, like people do with boats." },
  { id: "penn", name: "Penn", first: "Penn", agent: true, role: "Answers replies and books the call", short: "Answers replies", tiny: "Answers replies", says: "I answer at 2 in the morning too.", line: "Software too, minus the cheekbones. Answers in about two minutes when he’s sure. When he isn’t, he asks us." },
];
export const cut = (id: Id) => (id === "penn" ? "/images/penn/penn-waving.webp" : `/images/rb/about/${id}-cut.webp`);
export const face = (id: Id) => (id === "penn" ? "/images/penn/cut-happy.webp" : `/images/rb/about/${id}-face.webp`);
