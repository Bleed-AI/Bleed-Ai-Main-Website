/** Our own marketing, counted on 30 December 2026 for 31 October to 30 December 2026. Client work is not in here.
 *  ARTICLES 10: bleedai.com/sitemap.xml read live (14 articles); 10 of them carry a date from 31 Oct 2026 on (src/content/blog front matter).
 *  FILMS 23: table content_pieces in campaign-master (client bleedai, kind video): 22 with status "approved" (21 for Taha's profile, 1 for the
 *    company page) plus "let's circle back after Easter", published 28 Dec. Finished films, not yet all posted. Same 22 as jobs.ts, plus the live one.
 *  POSTS 32: the same table, status "published" with a LinkedIn link, published_at from 31 Oct: 34 rows, minus the film above (counted as a film)
 *    and minus one repost on the company page. 29 of the 32 carry a picture, slides or a clip we made. 21 covers are shown (left out: text only, prices we no longer charge, one early cover whose small line we have since corrected);
 *    The cover that says we were not on the list stays off too (brand decision C12: never print our own count). The picture of a held email stays off the wall too, because its circled line is the one we held it for. It is only in B, where that is the point.
 *  Count again on the day this goes live. */
export const SPAN = "31 October to 30 December 2026";
export const COUNT = { articles: 10, films: 23, posts: 32 } as const;
export type Kind = keyof typeof COUNT;
export type Piece = { kind: Kind; src: string; alt: string };
const W = "/images/lab/wall/";
const f = (n: string, alt: string): Piece => ({ kind: "films", src: W + n + ".webp", alt }), a = (n: string, alt: string): Piece => ({ kind: "articles", src: W + "a-" + n + ".webp", alt }), p = (n: string, alt: string): Piece => ({ kind: "posts", src: W + "p-" + n + ".webp", alt });

export const FILMS: Piece[] = [
  f("credit-score", "Your email has a credit score"), f("knock-a-song", "Knock a song on your desk"), f("two-words", "Two words changed. ChatGPT forgot Pipedrive"), f("sunday-homepage", "Sunday, 11 pm. The homepage. Again."),
  f("same-question-100", "Same question. 100 times. 33 agencies"), f("microsoft-share", "Whose email is at Microsoft?"), f("thirty-six-pages", "ChatGPT pulls up 36 pages. It shows you 3"), f("promised-nine", "Our AI promised 9:00. It had checked 8:00"),
  f("ovens", "He needs an oven fixed. She fixes ovens"), f("best-invisible", "You can be the best and still be invisible"), f("homicide-trial", "A real automatic reply to a cold email"), f("fourteen-asleep", "14 AIs working. Laptop: asleep"),
  f("five-stars", "5 stars out of 5. People trust you less"), f("forty-chairs", "She wants 40 chairs. Watch where it goes"), f("per-meeting", "Would you pay per meeting?"), f("whos-good", "ChatGPT doesn't know who's good"),
  f("in-real-life", "If people followed up in real life"), f("valid-left-2015", "This email is valid. The person left in 2015"), f("one-in-thirteen", "1 in 13 B2B sites shuts AI out"), f("old-podcast", "You hide your price. ChatGPT quotes an old podcast"),
  f("brain-bleeds", "I asked an AI about my company. It read about brain bleeds"), f("circle-back", "Two nice people. Nobody can say no"), f("meet-yours", "No marketing team? Meet yours"),
];
export const ARTICLES: Piece[] = [
  a("cold-email-length-microsoft-spam", "How long should a cold email be?"), a("chatgpt-same-question-different-answers", "Ask ChatGPT once and you've learned nothing"), a("how-many-follow-up-emails", "How many follow-ups?"), a("what-sources-does-chatgpt-use", "ChatGPT pulls up 36 pages and shows you 3"),
  a("does-chatgpt-read-your-website", "Does ChatGPT read your website?"), a("how-small-companies-get-recommended-by-chatgpt", "Two words knocked Pipedrive out of ChatGPT's answer"), a("what-people-reply-to-cold-emails", "Two thirds of cold email replies come from nobody"), a("does-a-longer-cold-email-get-more-replies", "Short cold emails against long ones, 24 times"),
  a("ai-search-citation-study-2026", "Which agency does AI name? 400 answers"), a("does-chatgpt-recommend-your-company", "Does ChatGPT recommend your company?"),
];
export const POSTS: Piece[] = [
  p("night-shift", "20 posts written. 8 fixes before I saw one"), p("switched-off", "We switched all of it off"), p("pt-software", "Who AI assistants name, physical therapy software"),
  p("bring-something", "A follow-up has to bring something"), p("not-on-list", "We asked ChatGPT who to hire. We weren't on the list"), p("no-reply", "The best reply is sometimes no reply"), p("four-ais", "We asked four AIs 20 agency questions, twice"),
  p("told-once", "I told it once. It kept it"), p("shortlist", "ChatGPT's agency shortlist is wide open"), p("last-posted", "Check when they last posted before you send a request"), p("three-databases", "Same 60 companies, three databases"),
  p("check-chatgpt", "Check if ChatGPT recommends your company"), p("guessed", "Guessed emails: 29 of 79 bounced"), p("board", "Tell me what you sell"), p("build-yourself", "Writing the email is the easy part"),
  p("four-habits", "The same 20 buyer questions to four AI assistants"), p("dead-end", "Marketing handles this, not me"), p("uae", "Who four AIs name in the UAE"), p("short-long", "Short or long? 24 tests, no difference"),
  p("one-market", "One market where a single name is in every AI answer"), p("guarantee", "A founder's reply"), p("roman-urdu", "Asked in Roman Urdu, answered in Roman Urdu"),
];
