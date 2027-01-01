/** Homepage lab: every section in page order, Sophiya's original first, then our versions. Words here are for Sophiya and Taha, not visitors.
 *  The component of a version is src/components/lab/<section>/<version id>.tsx, listed in map.tsx. Created 2026-12-30.
 *  off: the section is left out of Claude's own page unless somebody chooses it. The first nine are his page. */
export type Version = { id: string; name: string; idea: string; hers?: boolean; pick?: boolean };
export type Section = { id: string; name: string; job: string; fresh?: boolean; off?: boolean; /** shown on the board only, never part of the assembled page */ alone?: boolean; note?: string; versions: Version[] };
export const HERS = (idea: string): Version => ({ id: "hers", name: "Sophiya's", idea, hers: true });

export const SECTIONS: Section[] = [
  { id: "hero", name: "First screen", job: "Say who we are, and make them stay.", note: "New on 1 January, after Taha turned down the shelf: N, L, K, J and M. No made-up emails or chats in them. N, L and K are about the visitor's own company, J is Sophiya's screen with more depth, M is our real work.", versions: [
    HERS("The word in the red strip changes, with app icons and questions around it."),
    { id: "N", name: "Who does your marketing?", idea: "The page asks. You answer, and thirty jobs change hands in front of you. Three stay yours.", pick: true },
    { id: "L", name: "The shadow", idea: "A few small people, and the shadow of a crowd behind them. Its own line: you don't have to look small." },
    { id: "K", name: "How many are you?", idea: "Set the size of your company, 2 to 50. Thirty red figures come up behind your people, one for each marketing job we do." },
    { id: "J", name: "Sophiya's, with depth", idea: "Her line, her red strip and her icons. Now a buyer asks one question at a time, her headline answers it, and the app it was asked in comes forward." },
    { id: "M", name: "Two months of work", idea: "A round wall of everything three people really made for our own company. It turns, and films play when you point at them." },
    { id: "A", name: "The stack", idea: "Finished pieces of real work, large. An article first, then the others take its place." },
    { id: "B", name: "One reply", idea: "One email thread, very large: a buyer writes back and Penn answers." },
    { id: "C", name: "The answer", idea: "A buyer asks ChatGPT who to hire. Its own line: be the name they bring up." },
    { id: "D", name: "The poster", idea: "The line, huge, on red. Nothing else competes." },
    { id: "E", name: "The nameless", idea: "Anyone can build it now. Getting known is the hard part. The visitor types their name and stands out." },
    { id: "F", name: "The one with a name", idea: "Taha's line on top. Under it a wall of nameless companies, and the visitor's own name, very large, in red." },
    { id: "G", name: "The shelf", idea: "A red shelf full of red books, and three white ones that come forward. Very few words. It is the picture of our own article: ChatGPT pulls up 36 pages and shows you 3." },
    { id: "H", name: "The yes", idea: "One short email, and the answer: sure, send it. Very few words." },
    { id: "I", name: "The gallery", idea: "Our work framed on a wall, and Penn looking at it. Very few words." } ] },
  { id: "ways", name: "What we do", job: "The four ways buyers find a company, understood at once.", versions: [
    HERS("Six tiles, one for each kind of work."),
    { id: "A", name: "Four sheets", idea: "One full-width sheet per way, each with one large piece of work. They slide over each other." },
    { id: "B", name: "Pick your problem", idea: "Press the sentence that is true for you and see the work that fixes it.", pick: true },
    { id: "C", name: "One buyer, one week", idea: "On Monday she has never heard of you. On Friday she leaves her email." },
    { id: "D", name: "One question, four ways", idea: "We asked one question and used the answer in an email, a post, an article and a page." } ] },
  { id: "proof", name: "Client proof", job: "People like me were glad they did it.", versions: [
    HERS("Three client videos and a moving row of quotes."),
    { id: "A", name: "The witness", idea: "A client's best sentence, very large, then a second client on camera and the results." },
    { id: "B", name: "Three faces", idea: "Three clients as big portraits. Press a face and they talk.", pick: true },
    { id: "C", name: "Word for word", idea: "Four client messages set like posters in a dark room." } ] },
  { id: "penn", name: "Penn", job: "How clever the part after the reply is.", fresh: true, versions: [
    { id: "A", name: "The long thread", idea: "A four week thread, with what Penn thought beside every email." },
    { id: "B", name: "51 held back", idea: "Emails Penn decided not to send, each with his reason. No rival can copy this.", pick: true },
    { id: "C", name: "Write back", idea: "The visitor types a reply and watches Penn read it and decide." },
    { id: "D", name: "Four words", idea: "A four word reply, and the four things he read before answering." } ] },
  { id: "why", name: "Why not just ChatGPT", job: "The question in every founder's head.", fresh: true, versions: [
    { id: "A", name: "Same brief, twice", idea: "ChatGPT wrote a good email and handed it back. Ours keeps going. We really ran it.", pick: true },
    { id: "B", name: "Three fair answers", idea: "ChatGPT, a hire or an agency: a fair answer to each, with proof." },
    { id: "C", name: "Still on your desk", idea: "Press a choice and see how many of 14 jobs stay yours. Says the same as first screen N, so never use both." },
    { id: "D", name: "35 pages, 3 shown", idea: "Anyone can write the page now. Getting it picked is the job." } ] },
  { id: "how", name: "Start free, then the price", job: "Starting feels easy.", versions: [
    HERS("Three steps with a phone, then the gift box."),
    { id: "A", name: "Pick your free one", idea: "Press one of five free pieces and see a finished one. The three prices sit below.", pick: true },
    { id: "B", name: "$0, then $2,500", idea: "Half red, half white: what is free, and everything Launch holds." },
    { id: "C", name: "A month of Launch", idea: "One calendar with every post, article, page and call that $2,500 buys." },
    { id: "D", name: "Four emails", idea: "The whole process as one short email thread." } ] },
  { id: "founder", name: "Taha", job: "A person to trust.", versions: [
    HERS("Hi, I'm Taha."),
    { id: "A", name: "Four reasons not to hire us", idea: "We say no first, beside a large photo of Taha.", pick: true } ] },
  { id: "faq", name: "Questions", job: "The last doubts.", versions: [
    HERS("Sixteen questions. A few answers are older than the new plans."),
    { id: "A", name: "Seven, with today's facts", idea: "Starts with the two questions our test buyers still had at the end: what do I get back, and when.", pick: true } ] },
  { id: "ending", name: "Ending", job: "One last clear step.", versions: [
    HERS("The final ask with the answer card."),
    { id: "A", name: "The empty sheet", idea: "A red room and one blank sheet: type your website, pick the first piece, go.", pick: true },
    { id: "B", name: "Talk to me", idea: "Taha's photo fills half the screen. His words and two buttons." },
    { id: "C", name: "Two doors", idea: "The page ends in two halves: the free build, or 15 minutes with Taha." },
    { id: "D", name: "Yours is next", idea: "A finished post, a film, and a sheet that is still empty." } ] },
  { id: "team", name: "Small team, big output", job: "Three people that feel like thirty.", fresh: true, off: true, note: "Not on Claude's page, to keep it short. The ChatGPT section already makes the point: three jobs stay yours, we do the rest.", versions: [
    { id: "A", name: "The wall", idea: "The covers we made in two months, large, with films that play.", pick: true },
    { id: "B", name: "Thirty jobs", idea: "Thirty job titles in one paragraph. Press one and see it done." },
    { id: "C", name: "3 and 30", idea: "A poster: 3 people you can call, and a 30 with our films playing inside it." } ] },
  { id: "part", name: "Your part", job: "It will not eat my week.", fresh: true, off: true, note: "Not on Claude's page, to keep it short. Good for the pricing page and for calls.", versions: [
    { id: "A", name: "Yes or no", idea: "Our approval screen, working. Approve a post, or ask for a change.", pick: true },
    { id: "B", name: "One press", idea: "A giant red Approve that slides off the finished post." },
    { id: "C", name: "Two hours", idea: "A month in a calendar: our work in black, the client's two hours in red." } ] },
  { id: "films", name: "Films", job: "I would watch that, and I want one.", fresh: true, off: true, note: "Not on Claude's page, to keep it short. Good for the Authority page.", versions: [
    { id: "A", name: "The cinema", idea: "One film at a time, large, in a dark room.", pick: true },
    { id: "B", name: "Script to screen", idea: "The script beside the film. The line being said turns black." },
    { id: "C", name: "The film wall", idea: "Every finished film on one wall." },
    { id: "D", name: "Lines you know", idea: "Three things everybody has heard at work. Pick one and its film plays." } ] },
  { id: "results", name: "Results", job: "Numbers you feel, not a dashboard.", off: true, note: "Not on Claude's page, to keep it short. The numbers stand under the client faces.", versions: [
    HERS("Three campaign dashboards, reply examples and messages."),
    { id: "A", name: "952 envelopes", idea: "One small envelope for every person who wrote back. They sort themselves." },
    { id: "B", name: "We sent it, they paid", idea: "One article in three sheets: sent, published, paid." },
    { id: "C", name: "Every twelfth", idea: "Twelve envelopes, and the twelfth has the answer in it." },
    { id: "D", name: "What came back", idea: "Two big numbers, each with how many people we had to ask." } ] },
  { id: "logo", name: "The logo in the menu", job: "The one thing every page starts with.", fresh: true, off: true, alone: true, note: "A judge called the present logo the cheapest thing on the site. Only a proposal, for Taha and Sophiya together.", versions: [
    { id: "A", name: "The same drop, clean", idea: "The drop drawn flat, with the letter the whole site uses." },
    { id: "B", name: "The name alone", idea: "No drop, only the name." },
    { id: "C", name: "The drop is the b", idea: "The drop becomes the first letter of the name. Claude's favourite of the three." } ] },
];
export const pickOf = (s: Section) => (s.off ? "" : (s.versions.find((v) => v.pick) ?? s.versions[0]).id);
export const sectionOf = (id: string) => SECTIONS.find((s) => s.id === id);
