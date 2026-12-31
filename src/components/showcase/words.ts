// Every word a visitor reads in the showcase that is not about their own company. No em or en dashes.
import type { Kind } from "./types";

export const STOPS = ["You", "Their question", "Who gets named", "Your build", "How it starts", "Send it"] as const;
export const NEXT = ["What your buyer asks", "See who gets named", "What we'd make first", "Show me how it starts", "Get it finished, free"] as const;
/** On the blank sheets further along the table. */
export const AHEAD = ["", "What your buyer asks AI", "Who gets named", "What we'd make first", "How yours starts", "Where to send it"] as const;

export const START = {
  title: "Get your first build free.",
  line: "Type your website. See who AI names when your buyers ask, then watch us start your build: an article, a buyer list, a page or a post.",
  button: "Start with my website",
  small: "No email needed to look. No card.",
  none: "No website yet?",
  empty: "Type your website first.",
  mail: "That's an email address. Which website is yours?",
  shape: "That doesn't look like a website. Try it like this: yourcompany.com",
};
export const KIND: Record<Kind, { name: string; a: string; line: string; yours: string }> = {
  article: { name: "An article", a: "an article", line: "One question your buyers ask, answered on your own site.", yours: "Your article, first draft" },
  ai: { name: "Who AI names", a: "an article, and who AI names", line: "We count who every assistant names, then write the article that count calls for.", yours: "Your article, first draft. The full list of who AI names comes with it." },
  outbound: { name: "25 buyers", a: "25 buyers for you", line: "By name, why each one now, and three emails.", yours: "Your list, first draft. The 25 real names come in the finished one." },
  inbound: { name: "A page or a tool", a: "a page or a tool", line: "Something people use, and leave their email for.", yours: "Your tool, first draft" },
  linkedin: { name: "A LinkedIn post", a: "a LinkedIn post", line: "Written and designed, ready to publish.", yours: "Your post, first draft" },
};
export const ORDER: Kind[] = ["article", "ai", "outbound", "inbound", "linkedin"];

export const HAND = {
  unreadable: { title: (h: string) => `We couldn't open ${h}.`, line: "Check the spelling, or carry on and a person reads your site." },
  not_served: { title: () => "We'd like a person to look at this one.", line: "Taha Anwar's team reads it. Within one working day a person writes back and tells you if we can help." },
  hour: { title: () => "We've read all the websites we can this hour.", line: "Pick what we should start with. A person reads your site and writes back." },
  limit: { title: () => "We've read all the websites we can for today.", line: "Pick what we should start with. A person reads your site and writes back." },
  none: { title: () => "No website yet? That's fine.", line: "Tell us what you sell. A person takes it from there." },
  stuck: { title: (h: string) => `This is taking too long for ${h}.`, line: "Pick what we should start with. A person reads your site and writes back." },
};
export type HandWhy = keyof typeof HAND;
export const PROMISE = "Within one working day a person writes back and tells you when it's ready. If we can't make a good one for you, we say so then.";
/** In the list on the fourth sheet, so that the headline and the pick are the same thing. */
export const PICK: Partial<Record<Kind, string>> = { ai: "An article, and who AI names", article: "An article on its own" };
/** On the last sheet: what is made, said the same way as on the sheets before. */
export const MADE: Record<Kind, string> = { article: "Your article", ai: "Your article, and who AI names", outbound: "Your 25 buyers", inbound: "Your page or tool", linkedin: "Your LinkedIn post" };
export const PRIVACY_ONLY = "We use your details to answer you and to stay in touch about our work. Tell us to stop any time.";
export const PRIVACY = "We use your details to make your build and to stay in touch about it and our work. Tell us to stop any time.";
