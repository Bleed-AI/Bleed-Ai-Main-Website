/** WHAT THE EXAMPLES SAY, once a visitor has typed a company name (and, if they like, pressed what they sell). EXAMPLES, all of it: made-up buyers, no client's trade.
 *  House copy rules (campaign-master scripts/lib/copy-human-gates.cjs passes every email here: no stock opener, a question that offers something already made, words a person types):
 *  - the email is about the buyer: one detail nobody could send to a second company;
 *  - it never claims anything about the visitor that we made up (no years, no customers, no results). What they "do" stays a thing that must be true of anyone in that kind;
 *  - the post is advice to buyers, not an event we invented for them.
 *  "" = no kind chosen: the words fit any company, because the thing the buyer named is never said. */
import type { Kind } from "../kit/company";
export type Set = {
  mail: { subject: string; buyer: string; tone: string; body: (n: string) => string[]; back: string[] };
  post: { text: string[]; card: string; ink: string; paper: string };
  answer: { q: string; why: [string, string, string][] };
  tool: { name: string; title: string; a: Slide; b: Slide; sum: (a: number, b: number) => number; lead: string; foot: (a: number, b: number) => string };
};
type Slide = { label: string; min: number; max: number; step?: number; start: number; money?: boolean };

export const SETS: Record<Kind, Set> = {
  "": {
    mail: { subject: "your letter", buyer: "Ruth Kessler", tone: "#6B4E71", body: () => ["Hi Ruth,", "In your letter to customers last month you said one thing still isn’t good enough, and then you named it. Not many companies would.", "It happens to be the thing we do all day. I put where I’d start on one page. Can I send it over?"], back: ["I got some looks for that line. Yes, send it.", "One page, you said? I’ll hold you to it."] },
    post: { text: ["The best question a buyer can ask us: “Who shouldn’t buy from you?”", "Every company has an answer. Not many say it out loud."], card: "Who shouldn’t buy from you?", ink: "#fff", paper: "#17171A" },
    answer: { q: "Who would you ask about this, for a company our size?", why: [["Their own page", "It answers your question in the first lines, with numbers.", "their site"], ["The list buyers use", "They’re on it, with the right words beside the name.", "a directory"], ["Their customers", "The reviews say what the work was like.", "a review site"]] },
    tool: { name: "What it costs you now", title: "What does leaving it as it is cost you?", a: { label: "Hours it takes a week", min: 1, max: 40, start: 6 }, b: { label: "People who lose them", min: 1, max: 30, start: 4 }, sum: (a, b) => a * b * 45 * 48, lead: "A year of it", foot: (_a, b) => `${b} ${b === 1 ? "person" : "people"}, 48 weeks, at $45 an hour.` },
  },
  // a buyer at a distributor, so it holds for a pump maker and for a soap maker: no shop, no shelf
  product: {
    mail: { subject: "your supplier page", buyer: "Nora Fielding", tone: "#7A5230", body: () => ["Hi Nora,", "Your supplier page says you let two makers go this year because nobody told you an order was late until the truck didn’t come. Fair enough.", "I put our lead times, the trade price and who picks up the phone on one page. Can I send it over?"], back: ["That page gets me in trouble every month. Yes, send it.", "And is it you who picks up?"] },
    post: { text: ["Before you buy from anyone, us included, ask what people send back, and why.", "A maker who can’t tell you hasn’t looked."], card: "Ask what people send back.", ink: "#17171A", paper: "#EBDDBF" },
    answer: { q: "We buy for three warehouses and want a second supplier by spring. Who should we talk to?", why: [["Their own page", "It says what it costs, how long it takes and who it isn’t for.", "their site"], ["A comparison", "It puts them next to three others and shows the differences.", "a trade magazine"], ["People who bought it", "The reviews say how it held up after a year.", "a review site"]] },
    tool: { name: "A late order", title: "What does a late order cost you?", a: { label: "Days it came late", min: 1, max: 60, start: 6 }, b: { label: "What a day without it costs", min: 50, max: 5000, step: 50, start: 400, money: true }, sum: (a, b) => a * b, lead: "This one order", foot: (a, b) => `Four like that a year make $${(a * b * 4).toLocaleString("en-US")}.` },
  },
  software: {
    mail: { subject: "the whiteboard", buyer: "Helen Brandt", tone: "#35507A", body: (n) => ["Hi Helen,", "Your ad for an operations assistant says “must be comfortable with four spreadsheets and a whiteboard”. I’m guessing the whiteboard does most of the work.", `I recorded two minutes of a Monday like that in ${n}. No whiteboard. Can I send it over?`], back: ["It does, and it’s mine. Yes, send it.", "Does it do the Friday report too?"] },
    post: { text: ["The demo always works. Ask to see it on a bad day.", "A failed import, a colleague who left, a month end with half the data missing. That’s the software you’re buying."], card: "Ask for the bad day demo.", ink: "#fff", paper: "#17171A" },
    answer: { q: "We’re 30 people and still run on spreadsheets. What should we move to?", why: [["Their own page", "It answers that exact question, with the price on it.", "their site"], ["A comparison", "It says what they do better, and where they don’t.", "a software site"], ["Companies your size", "The reviews say how long the move took.", "a review site"]] },
    tool: { name: "Spreadsheet cost", title: "What do the spreadsheets cost you?", a: { label: "Hours of copying a week", min: 1, max: 40, start: 6 }, b: { label: "People who do it", min: 1, max: 30, start: 3 }, sum: (a, b) => a * b * 45 * 48, lead: "A year of copying", foot: (_a, b) => `${b} ${b === 1 ? "person" : "people"}, 48 weeks, at $45 an hour.` },
  },
  service: {
    mail: { subject: "your three jobs", buyer: "Martin Hale", tone: "#4B5A3A", body: () => ["Hi Martin,", "Overton went from 8 people to 19 this year, and your name is still on every quote, every invoice and every apology in the reviews. That can’t leave much of a Sunday.", "I wrote down which of the three I’d take off you first, and why. It’s one page. Can I send it over?"], back: ["My wife says the invoices. I say the apologies.", "Yes, send it. I want to see which one you picked."] },
    post: { text: ["The cheapest quote and the dearest one usually describe two different jobs.", "Before you compare the prices, ask each of them what they left out."], card: "Ask what the quote leaves out.", ink: "#fff", paper: "#1F4E5F" },
    answer: { q: "We’ve grown to 30 people and I still do this myself. Who should we hire for it?", why: [["Their own page", "It says what they’d do in the first month, and what it costs.", "their site"], ["The list buyers use", "They’re on it for companies your size.", "a directory"], ["Their clients", "They say what changed, in their own words.", "a review site"]] },
    tool: { name: "Your own hours", title: "What does doing it yourself cost?", a: { label: "Hours of yours a week", min: 1, max: 40, start: 5 }, b: { label: "What your hour is worth", min: 40, max: 500, step: 10, start: 120, money: true }, sum: (a, b) => a * b * 48, lead: "A year of your time", foot: (a) => `${(a * 48).toLocaleString("en-US")} hours, or ${Math.round((a * 48) / 40)} working weeks.` },
  },
  trade: {
    mail: { subject: "Linden Court", buyer: "Carla Reyes", tone: "#8A3F2F", body: () => ["Hi Carla,", "Three tenants at Linden Court wrote pretty much the same thing in their reviews this fall: the work gets done, but nobody tells them when.", "I’d start with whichever job has waited longest. You’d get a day, a price and the name of who’s coming. That’s it. I wrote down the three things I’d need to know first. Can I send them over?"], back: ["That’d be number 12. Since October.", "Yes, send them. And who’d be coming?"] },
    post: { text: ["Three questions before you let anyone start. Who exactly is coming? What if you find something nobody expected? When do I pay the last part?", "If the answers take long, the job will too."], card: "Three questions before anyone starts.", ink: "#fff", paper: "#33412F" },
    answer: { q: "We need someone reliable for the building on Linden Court, before winter. Who should we call?", why: [["Their own page", "It names the towns they cover and what a job usually costs.", "their site"], ["The local list", "They’re on it, with a phone number that works.", "a directory"], ["Their customers", "The reviews say they came on the day they said.", "a review site"]] },
    tool: { name: "The price of waiting", title: "What does waiting cost you?", a: { label: "What a week of it costs", min: 20, max: 1000, step: 10, start: 150, money: true }, b: { label: "Weeks it’s been like this", min: 1, max: 52, start: 9 }, sum: (a, b) => a * b, lead: "So far", foot: (a) => `Another month of it adds $${(a * 4).toLocaleString("en-US")}.` },
  },
};
