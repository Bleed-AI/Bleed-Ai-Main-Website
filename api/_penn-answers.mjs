// What Penn says on the website. ONE list, two readers: the chat panel (src/components/lab/penn) shows these word for word with no server,
// and api/penn-chat.mjs hands them to the live answer as its fact sheet. Change a fact HERE. Files that start with _ are not public functions.
// Sources: campaign-master clients/bleedai/strategy/sprint-2027-01 (DECISIONS S1 to S36, lab/PRICING-ROUND-2.md, lab/PENN-FACTS.md) and
// clients/bleedai/PROOF-AND-CREDIBILITY.md. Created 2026-12-30. No long dashes, no client names, no invented numbers.
// act: the button under an answer (free = the free build, call = 15 minutes with Taha, price = the pricing page). words: how people type it.

export const ANSWERS = [
  { id: "price", q: "What does it cost?", mood: "happy", act: "price", next: ["launch", "contract", "free"],
    a: "Plans start at $2,500 a month. That’s Launch. Growth is $4,600 and Full team is $8,500. All our outside tools are in the price. The one extra on Launch is sending domains if you want email, about $13 each, once, and they stay yours.",
    words: ["cost", "price", "pricing", "how much", "expensive", "budget", "fee", "rates", "monthly"] },
  { id: "launch", q: "What do I get for $2,500?", mood: "proud", act: "price", next: ["unlimited", "different", "free"],
    a: "One main goal, worked every week. If that’s meetings, it’s LinkedIn outreach, up to 15,000 emails a month and a landing page. On top, in every plan: posts up to 5 a week, articles up to 1 a week, a monthly report on which companies ChatGPT recommends in your market, a strategy call, and me on the email replies.",
    words: ["2500", "2,500", "launch", "included", "include", "what do i get", "whats in", "what's in", "starter", "smallest plan", "cheapest"] },
  { id: "growth", q: "What’s in Growth and Full team?", mood: "calm", act: "price", next: ["launch", "contract", "call"],
    a: "Growth is $4,600: your main goal pushed harder with the others running behind it. Think up to 25,000 emails, films, a page and a calculator together. Full team is $8,500 and has everything at its highest amount. Launch is the best place to start. Move up when something works.",
    words: ["growth", "4600", "4,600", "8500", "8,500", "full team", "bigger plan", "upgrade", "difference between plans"] },
  { id: "free", q: "What’s the free build?", mood: "celebrating", act: "free", next: ["freecatch", "price", "who"],
    a: "One finished piece of work, made for your company, free. You pick: 25 buyers with a reason for each, a page or small calculator, an article, a LinkedIn post, or a check of who ChatGPT recommends when your buyers ask. You keep it whether you hire us or not.",
    words: ["free", "trial", "sample", "try", "test", "first build"] },
  { id: "build", q: "What is a build?", mood: "happy", act: "free", next: ["free", "freecatch", "price"],
    a: "A finished piece of marketing work, ready to use. It can be a page for your site, an article, a LinkedIn post, or a list of 25 buyers with a reason for each. The first one we make for you is free.",
    words: ["what is a build", "what's a build", "a build", "builds", "mean by build", "free build"] },
  { id: "howmany", q: "How many customers will I get?", mood: "thinking", act: "free", next: ["when", "promise", "proof"],
    a: "I can’t promise customers. What I can give you is our own average: of the 7,500 people we email in a month on Launch, 22 to 37 write back interested. How many of them buy depends on your offer and your calls. Email starts in week three.",
    words: ["how many customers", "how many clients", "how many leads", "how many meetings", "how many calls", "how many people", "customers do i get", "leads do i get", "customers will i", "get for 2500", "get for $2,500", "how many sales"] },
  { id: "chatgpt", q: "Can’t I just use ChatGPT?", mood: "calm", act: "free", next: ["aiwork", "time", "free"],
    a: "For one post, do. It writes well. Then somebody still has to choose the topic, check the facts, find the buyers, send it, answer what comes back and do it again next week. That’s the part we take off your desk.",
    words: ["just use chatgpt", "use chatgpt", "chatgpt myself", "do it with chatgpt", "claude myself", "do it myself", "why not chatgpt", "use claude", "use ai myself"] },
  { id: "mine", q: "Does this work for a company like mine?", mood: "curious", act: "free", next: ["who", "howmany", "free"],
    a: "Probably, if you sell to other businesses and nobody owns marketing. We’re not made for shops that sell to consumers. Tell me what you sell and who buys it, and I’ll tell you where I’d start.",
    words: ["company like mine", "company like ours", "does it work for", "does this work for", "would this work for", "would it work for", "work in my industry", "right for my industry", "in our industry", "for our industry", "my sector", "my niche", "work for me", "work for us", "work for my", "my company", "my business", "my industry", "for my kind", "my market"] },
  { id: "freecatch", q: "What’s the catch with free?", mood: "calm", act: "free", next: ["free", "contract", "proof"],
    a: "No card and nothing to cancel. We’d rather show you the work than describe it, and we hope you’ll want more. If you don’t, the piece is still yours. A person writes back within one working day after you ask.",
    words: ["catch", "why free", "credit card", "card", "no strings", "really free"] },
  { id: "different", q: "How are you different from an agency?", mood: "proud", act: "free", next: ["aiwork", "time", "price"],
    a: "Most agencies sell one channel, so that channel is always the answer. We write to your buyers, post on LinkedIn, publish articles and work on what ChatGPT says about you, look at what’s bringing you business, and move the work there each month. Same price when we move it. And you see finished work before you pay.",
    words: ["agency", "agencies", "different", "why you", "why bleedai", "versus", "vs", "compare", "competitor", "better than"] },
  { id: "domain", q: "Will this hurt my email domain?", mood: "calm", act: "call", next: ["annoy", "coldfail", "approve"],
    a: "No, because we never send from it. Outreach goes from separate domains we set up for you, and new inboxes warm up for about two weeks first. Your main domain stays out of it.",
    words: ["domain", "spam", "deliverability", "reputation", "blacklist", "burn", "inbox"] },
  { id: "contract", q: "Do I need a contract?", mood: "happy", act: "price", next: ["keep", "price", "free"],
    a: "No contract. It’s month to month and you can cancel any time. What we made for you stays yours.",
    words: ["contract", "contracts", "commit", "commitment", "sign up for", "tied in", "stop any time", "minimum term", "minimum", "lock in", "locked", "cancel", "month to month", "terms", "notice"] },
  { id: "keep", q: "What do I keep if I stop?", mood: "calm", act: "free", next: ["contract", "price", "free"],
    a: "Everything we made: the articles, posts, pages, the buyer list, the emails and their replies, and your sending domains.",
    words: ["keep", "own", "ownership", "own the domains", "if i leave", "if i stop", "if we stop", "leave", "belongs"] },
  { id: "when", q: "When will I see something?", mood: "thinking", act: "free", next: ["promise", "domain", "free"],
    a: "Posts and articles go out first. LinkedIn invitations start in week one. Email starts in week three, because new inboxes need about two weeks to warm up. Being named by AI takes longer, and nobody honest can give you a date for that.",
    words: ["when", "how long", "how long until", "see results", "how fast", "timeline", "results take", "soon", "how quickly", "start date", "when do you start", "when does it start", "how soon", "get started", "up and running", "first emails", "warm up"] },
  { id: "promise", q: "Can you guarantee leads?", mood: "calm", act: "call", next: ["proof", "notwork", "free"],
    a: "No, we don’t promise a number, of leads or of meetings. Here’s our average: on Launch we write to about 7,500 people a month, and 22 to 37 of them write back interested. Email starts in week three. You see the numbers every month, and what isn’t working gets moved.",
    words: ["guarantee", "guarantee results", "guaranteed", "guarantees", "promise", "promised", "for sure", "number of meetings", "number of leads", "commit to a number", "book me meetings", "meetings a month", "roi", "return"] },
  { id: "notwork", q: "What if it doesn’t work?", mood: "thinking", act: "call", next: ["promise", "contract", "proof"],
    a: "We tell you, with the numbers, and move the work: another market, another offer, or another channel. The price stays the same. It’s month to month, so you’re never stuck with us.",
    words: ["doesn't work", "doesnt work", "does not work", "will not work", "isn't working", "doesn't work out", "not working", "stops working", "nothing happens", "nobody replies", "no replies", "no one answers", "it flops", "fail", "refund", "money back", "no results"] },
  { id: "proof", q: "Show me real results.", mood: "proud", act: "free", next: ["promise", "who", "free"],
    a: "One campaign: we emailed 11,436 people about a software trial, 952 wrote back and 529 were interested. Our usual is lower: about 1 interested person for every 200 we email, or 1 in 300 if you leave out the best campaign in that count. Three clients tell you themselves, on camera, on our homepage.",
    words: ["results", "results so far", "what results", "track record", "worked before", "worked for others", "best campaign", "proof", "case study", "case studies", "clients", "references", "reviews", "testimonials", "examples", "success"] },
  { id: "time", q: "How much of my time does it take?", mood: "calm", act: "free", next: ["approve", "when", "free"],
    a: "About two hours a month. A strategy call, your yes on the work, and a short talk about your stories so the posts sound like you.",
    words: ["how much of my time", "my time", "hours", "time does it take", "time from me", "busy", "effort", "workload", "involved"] },
  { id: "approve", q: "Do I approve things first?", mood: "calm", act: "free", next: ["unsure", "time", "aiwork"],
    a: "Yes. You approve every post and article before it goes live, and every email before the first one goes out. For replies you choose: I can show you each answer first, or send them myself and ask you about the hard ones.",
    words: ["approve", "approval", "sign off", "control", "before i say yes", "without my ok", "without my approval", "without asking", "review before", "before it goes"] },
  { id: "aiwork", q: "Is this just AI writing?", mood: "thinking", act: "free", next: ["approve", "bot", "proof"],
    a: "AI does the drafting and the counting. What it works from is yours: your stories, your numbers, your opinions. Every claim needs a source or it comes out, and nothing gets published without your yes.",
    words: ["just ai", "ai writing", "ai generated", "ai content", "slop"] },
  { id: "bot", q: "Are you a real person?", mood: "waving", act: "call", next: ["pennwork", "unsure", "call"],
    a: "No, I’m AI. My day job is answering people who write back to our emails, for us and for clients. Here I answer questions about BleedAI. If you’d rather have a person, Taha takes 15 minute calls.",
    words: ["real person", "are you ai", "are you an ai", "is this ai", "am i talking to", "chatbot", "a bot", "human", "robot", "are you real", "who are you", "your name"] },
  { id: "pennwork", q: "What do you actually do all day?", mood: "proud", act: "free", next: ["unsure", "pennstop", "approve"],
    a: "I answer people who write back to our emails. I read the whole conversation and their website first, note what they told me, and decide what to say or whether to stay quiet. If they say try me in March, I write in March, with something new to show them.",
    words: ["what do you do", "your job", "follow up", "follow ups", "chase", "chasing", "replies", "who answers", "how smart", "penn"] },
  { id: "seefirst", q: "Who sees the emails first?", mood: "calm", act: "free", next: ["approve", "annoy", "domain"],
    a: "You do. You see the names and can take anyone off, and you approve every email before the first one goes out. For the answers I write you choose: say yes to each one first, or let me run. When I’m not sure, I ask a person.",
    words: ["who sees", "see the emails", "see the emails first", "see them first", "read the emails", "check the emails", "emails before they go", "before they go out", "before you send", "before anything goes out", "before it is sent", "who writes the emails", "who checks"] },
  { id: "unsure", q: "What if you get a reply wrong?", mood: "thinking", act: "call", next: ["approve", "pennwork", "pennstop"],
    a: "It can happen, so I’m careful with the ones that matter. A contract, an odd price, a fact I can’t find: I write a draft, say why I’m stuck, and wait for a person. Correct me in plain words and I keep it as a rule.",
    words: ["wrong", "mistake", "make things up", "hallucinate", "unsure", "not sure", "error"] },
  { id: "pennstop", q: "When do you stop chasing?", mood: "calm", act: "free", next: ["pennwork", "annoy", "free"],
    a: "When they say no, or when I’ve got nothing new to give them. Someone once asked for the document and no call. The next draft asked for a call, so I didn’t send it.",
    words: ["stop chasing", "give up", "pushy", "annoying follow", "too many emails", "nagging"] },
  { id: "who", q: "Who is this for?", mood: "calm", act: "free", next: ["haveteam", "price", "free"],
    a: "Companies that sell to other businesses, about 10 to 50 people, run by the founder, with nobody in charge of marketing. If you have one person doing all of it, we make the things they never get to.",
    words: ["who is it for", "right fit", "small company", "small companies", "startup", "good fit"] },
  { id: "haveteam", q: "We already have a marketer.", mood: "happy", act: "call", next: ["different", "price", "free"],
    a: "Good, keep them. They know your company. We do the making: the lists, the emails, the posts, the articles, the counting. They decide, and stop doing everything themselves at night.",
    words: ["marketer", "marketing person", "marketing team", "in house", "in-house", "already have an agency", "marketing manager"] },
  { id: "tools", q: "We already use Apollo or Clay.", mood: "calm", act: "call", next: ["domain", "different", "price"],
    a: "Keep it, we’ll start from its list. A tool gives you names. Somebody still has to throw out the wrong ones, find the people it missed, write to them, and answer what comes back.",
    words: ["apollo", "clay", "instantly", "hubspot", "tool", "software", "crm", "salesforce"] },
  { id: "coldfail", q: "We tried cold email. It failed.", mood: "thinking", act: "call", next: ["domain", "notwork", "proof"],
    a: "You’re not alone. It’s usually the list or the offer, sometimes emails landing in spam. We check which one it was before sending anything. And if email isn’t for your market, the work goes to something else.",
    words: ["tried cold email", "cold email doesn't", "cold email dead", "failed", "burned", "didn't work before", "tried before"] },
  { id: "annoy", q: "Will this annoy people?", mood: "calm", act: "call", next: ["pennstop", "domain", "approve"],
    a: "You see the names first and can take anyone off. Each person gets one email and one follow-up. Whoever says stop is off every list the same day.",
    words: ["annoy", "unsubscribe", "opt out", "spammy", "complain", "gdpr", "legal", "small industry"] },
  { id: "ainame", q: "Can you get ChatGPT to name us?", mood: "thinking", act: "free", next: ["when", "free", "price"],
    a: "We can work on it, and nobody can promise it. We ask ChatGPT, Claude, Perplexity and Google your buyers’ questions, see who they name and what they read, then write what’s missing and ask those sites to add you. You get the count every month.",
    words: ["chatgpt", "perplexity", "gemini", "ai search", "ai visibility", "geo", "seo", "named by ai", "recommend"] },
  { id: "unlimited", q: "Is unlimited really unlimited?", mood: "calm", act: "price", next: ["launch", "regulated", "never"],
    a: "There’s no monthly limit, but there is a pace: up to 5 posts and 1 new article a week. That’s about as fast as anyone can approve them and still mean it.",
    words: ["unlimited", "how many posts", "how many articles", "limit"] },
  { id: "never", q: "I’ve never posted on LinkedIn.", mood: "happy", act: "free", next: ["time", "approve", "free"],
    a: "That’s fine. You tell us about your work for 30 minutes, the way you’d tell a friend. The posts are already in your answers. You don’t have to be on camera either.",
    words: ["linkedin", "posting", "never posted", "camera", "personal brand", "content"] },
  { id: "regulated", q: "We’re in health, legal or finance.", mood: "calm", act: "call", next: ["approve", "price", "free"],
    a: "It works, a bit slower. Up to 3 posts a week and 2 articles a month, and your own expert reads every piece before it goes out.",
    words: ["health", "healthcare", "medical", "legal", "law", "law firm", "finance", "accounting", "compliance", "regulated", "hipaa"] },
  { id: "one", q: "I only need a landing page.", mood: "calm", act: "price", next: ["free", "contract", "keep"],
    a: "Then take one month. $2,500 gets you the page plus the rest of that month’s work, and you can stop after it. Or ask for the page as your free build and see how it looks first.",
    words: ["landing page", "only need", "just need", "one off", "one-off", "website", "calculator", "single project"] },
  { id: "discount", q: "Can I get a discount?", mood: "calm", act: "free", next: ["free", "launch", "contract"],
    a: "No. The prices on the page are the prices, and $2,500 is the smallest plan. If you want to be sure before you pay, that’s what the free build is for.",
    words: ["discount", "cheaper", "deal", "negotiate", "coupon", "lower price", "too expensive"] },
  { id: "call", q: "Can I talk to a person?", mood: "waving", act: "call", next: ["about", "free", "price"],
    a: "Of course. Taha started BleedAI and takes the calls himself. It’s 15 minutes, mostly him asking what you’re working on.",
    words: ["talk to", "speak", "call", "meeting", "phone", "contact", "taha", "email you", "book"] },
  { id: "about", q: "Who runs BleedAI?", mood: "proud", act: "call", next: ["proof", "call", "different"],
    a: "Taha Anwar. Before this he taught AI and computer vision to more than a million students online. It’s a small team that works remotely, based in Sheridan, Wyoming.",
    words: ["who runs", "founder", "owner", "where are you", "based", "location", "team", "about you", "about bleedai"] },
];

export const FIRST = ["price", "different", "free", "pennwork"];
export const byId = (id) => ANSWERS.find((x) => x.id === id);

const norm = (s) => ` ${String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9$,' ]+/g, " ").replace(/\s+/g, " ").trim()} `;
// Words that do not change what is being asked. Anything else he did not recognise means: this may be another question.
const PLAIN = new Set(("a an the and or but so to of in on at for from with without by as is are am be been was were do does did done can could will would should shall may might must have has had i im ive we our us you your youre me my mine it its this that these those there here he she they them his her their who what whats when where which why how happen happens months yours u ur number numbers send sent one two three after before meeting meetings lead leads customer customers sales reply replies email emails industry sector b2b if then than just only even still also too very really actually exactly please hi hello hey ok okay yes no not dont doesnt isnt cant wont get got give need want like know tell explain say mean about any some all one more much many long take takes make made use work works help see show look thing things something anything kind sort bit let lets go going first back up out per each every year month months monthly week weeks day days now soon company companies business businesses firm people person someone somebody bleedai penn taha marketing service services plan plans offer offers buy hire pay paying charge money dollars hurt affect happen happens possible right sure good real main old new able guys sir thanks thank").split(" "));
const tokens = (s) => norm(s).trim().split(/[ ,]+/).map((w) => w.replace(/'/g, "")).filter(Boolean);
/** The written answer that fits what somebody typed. Exact question = 100. sure = it answers THIS question: nothing important in it is left over. */
export function bestWritten(text) {
  const t = norm(text);
  let best = null, score = 0, used = [];
  for (const x of ANSWERS) {
    if (norm(x.q).trim() === t.trim()) return { answer: x, score: 100, sure: true };
    let s = 0; const hits = [];
    for (const w of x.words) { const k = norm(w), n = w.split(" ").length; if (t.includes(k) || t.includes(k.trimEnd() + "s ")) { s += n * n + 1; hits.push(...tokens(w)); } }
    if (s > score) { score = s; best = x; used = [...hits, ...tokens(x.q)]; }
  }
  const known = new Set(used), left = tokens(text).filter((w) => !PLAIN.has(w) && !known.has(w) && !known.has(w.replace(/s$/, "")) && !/^\d+$/.test(w)).length;
  return { answer: best, score, sure: !!best && (score >= 10 ? left <= 3 : score >= 5 ? left <= 1 : score >= 2 && left === 0) };
}
/** Everything the written answers can say about a message, or null. Two questions get both answers; a question he does not know is said out loud. */
const HOLDS = { howmany: ["when", "launch", "promise"], launch: ["price"], price: ["growth"], contract: ["keep"], promise: ["howmany", "when", "launch"], seefirst: ["approve"], notwork: ["contract"], build: ["free"], free: ["freecatch"] };
export const DUNNO = "I don’t have that one. Taha does.";
export function fromWritten(text) {
  const whole = bestWritten(text), got = []; let missed = false;
  for (const sentence of String(text || "").split(/[?!.\n;]+/)) {
    let any = false;
    for (const part of [...sentence.split(/,|\b(?:and|also|plus)\b/i), sentence]) { const b = bestWritten(part); if (b.sure) { any = true; if (!got.includes(b.answer)) got.push(b.answer); } }
    if (!any && tokens(sentence).filter((w) => !PLAIN.has(w)).length && tokens(sentence).length > 2) missed = true;
  }
  if (!got.length && whole.sure) got.push(whole.answer);
  const left = got.filter((x) => !got.some((y) => y !== x && (HOLDS[y.id] ?? []).includes(x.id))).slice(0, 2);
  if (!left.length) return null;
  if (missed && !whole.sure && left.length === 1 && !/[?!.\n;]\s*\S/.test(String(text))) return null; // one sentence, half understood: that is a no
  return { text: [...left.map((x) => x.a), ...(missed && left.length < 2 ? ["The other part: " + DUNNO[0].toLowerCase().replace("i", "I") + DUNNO.slice(1)] : [])].join("\n\n"), act: missed ? "call" : left.find((x) => x.act !== "none")?.act ?? "none", mood: left[0].mood, next: left.flatMap((x) => x.next).filter((i, n, a) => a.indexOf(i) === n && !left.some((x) => x.id === i)).slice(0, 3) };
}
