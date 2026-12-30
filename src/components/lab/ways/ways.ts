/** The four ways, in the words a founder uses. Shared by the versions of this section.
 *  Truth: posts "unlimited, up to 5 a week" (DECISIONS S34); Penn answers EMAIL replies (PENN-FACTS.md); nobody can promise a mention by AI (Questions.tsx). */
export type WayId = "outbound" | "authority" | "ai" | "inbound";
export type Way = { id: WayId; name: string; plain: string; says: string; more: string; href: string };
export const WAYS: Way[] = [
  { id: "outbound", name: "Outbound", plain: "We go to your buyers.", says: "They get an email worth answering.", more: "We find the companies that fit and the one person there who'd buy, then write to them by email and LinkedIn. Penn, our AI, answers the email replies and agrees the time.", href: "/outbound/" },
  { id: "authority", name: "Authority", plain: "Your buyers know your name.", says: "They stop at your founder's post.", more: "Posts and short films for you and your company page, made from things you know and rivals don't. Unlimited posts, up to 5 a week.", href: "/linkedin-authority/" },
  { id: "ai", name: "AI visibility", plain: "ChatGPT can bring you up.", says: "They ask ChatGPT. We work on what it reads.", more: "Articles, listings and the sites these assistants quote. Nobody can promise you a mention, so we ask them the same questions every month and count.", href: "/get-recommended-by-ai/" },
  { id: "inbound", name: "Inbound", plain: "Visitors turn into leads.", says: "They use your calculator and leave an email.", more: "Pages and small tools on your own site that people want to use. Whoever uses one tells you what they need before you've said a word.", href: "/inbound-engine/" },
];
