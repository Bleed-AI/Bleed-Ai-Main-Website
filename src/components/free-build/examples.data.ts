// What a finished free build looks like. The outbound one is made up and says so on the page; the other three are real,
// public pieces of ours (board numbers: src/content/boards/managed-it-providers.json). No em or en dashes.

/** The made up seller of the outbound example: software that plans warehouse shifts. [company, why now, who to write to] */
export const BUYERS: [string, string, string][] = [
  ["Cold storage company, Ohio, 140 people", "Opened a second site on 3 December", "Operations director"],
  ["Furniture importer, New Jersey, 60 people", "Four job ads for shift leads since November", "Warehouse manager"],
  ["Pet food maker, Kansas, 210 people", "New head of supply chain, started 1 December", "Head of supply chain"],
  ["Medical supplies distributor, Texas, 95 people", "Won a hospital contract, announced 9 December", "Chief operating officer"],
  ["Parcel sorter, Tennessee, 180 people", "Hiring 40 night workers for January", "Night operations manager"],
  ["Tile and stone wholesaler, Georgia, 45 people", "Moved to a building twice the size", "Owner"],
  ["Online shoe store, Oregon, 70 people", "Reviews in December complain about late parcels", "Fulfilment lead"],
  ["Bakery supplier, Illinois, 130 people", "Bought a competitor in October", "Operations director"],
  ["Auto parts distributor, Michigan, 160 people", "Added Saturday delivery on 1 December", "Distribution manager"],
  ["Craft beer distributor, Colorado, 55 people", "Job ad asks for somebody to fix the rota", "General manager"],
  ["Vitamin brand, Utah, 85 people", "Left its outside warehouse and opened its own", "Head of operations"],
  ["Electrical wholesaler, Florida, 120 people", "Third branch opens in February", "Branch operations manager"],
  ["Toy importer, California, 40 people", "Peak season job ads still open after Christmas", "Owner"],
  ["Paper goods maker, Wisconsin, 230 people", "New plant manager since November", "Plant manager"],
  ["Farm equipment dealer, Iowa, 75 people", "Parts warehouse now runs two shifts", "Parts manager"],
  ["Frozen meals brand, Pennsylvania, 110 people", "Now sold in 300 more stores", "Supply chain manager"],
  ["Office furniture rental, New York, 65 people", "Lost its operations manager in October", "Chief operating officer"],
  ["Plumbing supplies chain, Arizona, 190 people", "Five job ads for warehouse supervisors", "Regional operations manager"],
  ["Book distributor, Indiana, 100 people", "Took over a rival's warehouse on 15 November", "Warehouse director"],
  ["Flower importer, Florida, 50 people", "Staffing up for February, first ads out now", "Operations manager"],
  ["Tool rental company, Missouri, 88 people", "Opened a central depot in December", "Depot manager"],
  ["Coffee roaster, Washington, 48 people", "Started packing for other brands", "Head of production"],
  ["Uniform supplier, North Carolina, 125 people", "Won a state contract, public record", "Operations director"],
  ["Bike parts store, Minnesota, 35 people", "Warehouse lead left, job open since November", "Founder"],
  ["Drinks wholesaler, Virginia, 150 people", "Merged two depots into one", "Logistics manager"],
];

export const EMAILS: { to: string; subject: string; body: string }[] = [
  { to: "Buyer 1", subject: "the second site", body: "Saw the new site opened on 3 December. Two sites usually means two rotas nobody can see side by side.\n\nWe drew how a cold store of 140 people could run both from one screen. Want me to send it?" },
  { to: "Buyer 2", subject: "four shift lead ads", body: "You've had four ads out for shift leads since November. Is it people leaving, or more shifts to cover?\n\nIf it's the second one, I have a one page plan that covers the gap with the team you have. Shall I send it over?" },
  { to: "Buyer 3", subject: "your first month", body: "Congrats on the new job. The rota is often the first thing a new head of supply chain gets asked about.\n\nI put together the five questions worth asking the shift leads in week one. Want them?" },
];

export const BOARD = {
  href: "/who-ai-names/managed-it-providers/",
  ask: "Which managed IT provider should a company like ours use?",
  answers: 48,
  article: { href: "/blog/how-small-companies-get-recommended-by-chatgpt/", img: "/images/blog/how-small-companies-get-recommended-by-chatgpt.png", title: "Two Words Knocked Pipedrive Out of ChatGPT's Answer" },
};

/** Taha's post of 23 December 2026, its real opening lines and its real picture. */
export const POST = {
  href: "https://www.linkedin.com/posts/taha-outbound_chatgpts-search-pulled-up-one-companys-activity-7541510482340528128-nfyW",
  img: "/images/free-build/post-who-ai-names.webp",
  lines: ["ChatGPT's search pulled up one company's articles while answering buyers.", "Then it named other companies, and never that one."],
};

/** The three inbound pieces, all real and all on this site. */
export const TOOL = {
  href: "/free-tools/cold-email-roi-calculator/", img: "/images/free-build/tool-roi-calculator.webp", w: 1050, h: 958, bar: "bleedai.com/free-tools",
  alt: "Our cold email calculator: sliders for leads, reply rate and deal size, and the revenue they lead to",
  label: "A calculator we built, live on this site.", open: "Try it", under: "Your buyers put in their numbers and see what it's worth to them.",
};
export const PAGE = {
  href: "/book-call/", img: "/images/free-build/page-book-call.webp", w: 1050, h: 760, bar: "bleedai.com/book-call",
  alt: "Our own booking page: 15 minutes with Taha, what each minute holds, and the calendar beside it",
  label: "A landing page of ours, live on this site.", open: "Open it", under: "One offer, one thing to do, and nothing that pulls the reader away from it.",
};
export const ARTICLE = {
  href: "/blog/does-chatgpt-read-your-website/", img: "/images/free-build/article-crawler-check.webp", w: 1050, h: 860, bar: "bleedai.com/blog",
  alt: "The opening of our article Does ChatGPT Read Your Website, with its picture",
  label: "An article of ours, with a free check built into it.", open: "Read it", under: "One question your buyers ask, answered with real numbers and something to try.",
};
