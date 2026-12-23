/** What a visitor reads about each service: one sentence, and what happens in months 1 to 3. Quantities are the same as in slots.ts. */
type Line = { month: string; months?: [string[], string[], string[]]; larger?: string; cost?: string };
const LINKEDIN_TOOL = "the tool that sends the requests";

export const LINES: Record<string, Line> = {
  "linkedin-posts": { month: "We write 8 LinkedIn posts a month in your voice, after looking at what your competitors post. Each one comes with an image, a carousel or a GIF.", months: [
    ["A short call about your voice, your rules and your topics", "8 posts, ideas first. You approve or change each one", "We agree who presses post, you or us"],
    ["8 more, shaped by the ones people read and answered", "A short note on what worked and what we changed"],
    ["8 more. By now the ideas come from your own results"]] },
  "lead-magnet-posts": { month: "3 posts a month, each offering a guide, a template or a small tool your buyers comment to get.", months: [
    ["We make one guide or tool with you", "3 posts offer it", "Everyone who comments gets it"],
    ["3 posts, with a new guide or a better version of the first"],
    ["3 posts", "The guide most people asked for gets a second version"]] },
  "post-engagers": { month: "Every week we go through the people who liked or commented on your posts and write to the ones who fit, on LinkedIn or by email.", months: [
    ["We list everyone from your recent posts and pick the ones who fit", "You approve the messages", "The first ones go out"],
    ["New people every week", "We answer replies, or pass them to you"],
    ["The same every week, and we get pickier, based on who answered"]] },
  "network-growth": { month: "150 to 200 invites a week to your buyers, sent from your profile.", cost: LINKEDIN_TOOL, months: [
    ["We connect your profile and you approve the list", "Invites start low and rise week by week"],
    ["150 to 200 invites a week"],
    ["The same number, with the list redone around who accepted"]] },
  "competitor-engagers": { month: "Every week we find the people engaging with your competitors' posts and write to the ones who fit, on LinkedIn and by email.", larger: "more competitors, and more people each week", months: [
    ["We pick the competitors with you", "We list who is under their posts and keep the ones who fit", "You approve the messages and the first ones go out"],
    ["New people every week", "We handle the replies"],
    ["We swap out the competitors whose crowd never answers"]] },
  video: { month: "One video of 10 to 12 minutes a month. We find the idea, write the script, record the screen and edit. You read the script and share your screen for the parts that show your product.", months: [
    ["You approve the topic and the script", "One finished video"],
    ["The second video, on the next topic"],
    ["The third, in the format that did best"]] },
  "video-repurpose": { month: "We cut your video for YouTube and your other channels, and write the title, the description and the call to action for each one.", months: [
    ["Your footage comes in", "One cut for each channel, with its own title and description", "You approve them"],
    ["Each new video, cut the same way"],
    ["More cuts for the channel that did best"]] },
  "smart-engagement": { month: "Most days we leave a useful comment under the posts your buyers read.", larger: "more people, every day", months: [
    ["We agree whose posts matter", "You approve the drafts before any comment goes out", "Then comments most days"],
    ["Comments most days"],
    ["More time on the people who answered"]] },
  articles: { month: "2 in-depth articles a month on your site, built on what your buyers search for, with pictures and small tools made for each one.", months: [
    ["We agree which questions to answer", "We check that Google and the AI crawlers can read your site", "2 finished articles, every source linked. You publish them, or we do once we have access"],
    ["2 more", "We check that the first two are in Google, and submit them if they aren't"],
    ["2 more", "A first look at how they show up for long, specific questions. We need your Search Console for that"]] },
  "ai-search": { month: "Every month we put 20 of your buyers' questions to ChatGPT, Claude, Perplexity and Google's AI, and give you a list of what to fix.", months: [
    ["We agree the 20 questions", "The first reading on all four", "A check of your site: can the crawlers get in, which pages are missing", "The fix list"],
    ["The second reading, next to the first", "Which fixes are done"],
    ["The third reading, and which way it is going", "Which pages the assistants show now"]] },
  citations: { month: "We write to the lists, roundups and publications AI assistants quote, 40 a month at most. Our own first run ended at 18 emails, and a narrow market will have fewer.", larger: "about 80 a month", months: [
    ["We find the pages AI quotes for companies like yours, and who runs them", "You approve the emails", "About 40 go out"],
    ["Follow-ups, new pages, and answers to whoever writes back", "If a list wants money, you decide"],
    ["What we won so far, and what each one cost", "The next list"]] },
  "lead-magnet-app": { month: "We build a calculator, a report or a small app and put it live on your site.", larger: "a more complex app", months: [
    ["We agree what it should do", "You try a first version and change what you want", "It goes live on your site, or on its own link"],
    ["Changes, once we see how people use it", "The leads go where you want them"],
    ["A second tool, or a bigger first one"]] },
  "page-revamp": { month: "We rebuild your homepage or a landing page, and do the technical SEO that goes with it.", larger: "several main pages", months: [
    ["We agree which page", "You see a mock and change what you want", "The page goes live with the technical SEO done"],
    ["The next page, or a second version of the first to test against it"],
    ["The next page"]] },
  "email-campaign": { month: "One campaign: 1,500 emails a month to about 750 buyers you pick, two each. We answer everyone who writes back.", months: [
    ["We agree your buyer and your offer", "You approve the list and every email", "We set up the sending. New inboxes warm up for about 2 weeks first", "The first emails go out"],
    ["1,500 emails", "We drop the angle that got no replies"],
    ["1,500 emails", "A new group or a new angle, tested next to the one that works", "Calls booked, counted against what was sent"]] },
  "buyer-list": { month: "Up to 4,000 people a month, found through the signs your best customers showed before they bought.", larger: "markets that are harder to find", months: [
    ["We work out with you what your best buyers had in common", "Up to 4,000 people, checked, and approved by you"],
    ["The next 4,000, with the signs adjusted to who replied or bought"],
    ["The same, with a new sign tested next to the best one"]] },
  "linkedin-outreach": { month: "We write to 500 to 800 of your buyers a month, from your LinkedIn.", cost: LINKEDIN_TOOL, months: [
    ["We connect your profile", "You approve the list and the messages", "Requests start low and rise week by week"],
    ["Full pace, inside LinkedIn's weekly limit", "We answer replies, or pass them to you"],
    ["The same pace, aimed at the kind of people who accepted and answered"]] },
  "direct-mail": { month: "A card or a letter to the accounts you want most, with a first line written for each one.", cost: "printing and postage", months: [
    ["We pick the accounts with you", "You approve the card", "The first ones go out once you say so"],
    ["The next batch, timed with the emails they get"],
    ["The same, for accounts that opened or answered somewhere else"]] },
  "website-visitors": { month: "We find out which companies visited your site and write to them.", cost: "the software that matches a visit to a company" },
  "job-signals": { month: "Every week we find companies whose new hires or job ads show they need you, and write to them.", months: [
    ["We agree which hires and which job ads matter", "The first weekly list", "You approve the messages"],
    ["A fresh list every week, and an email to each company on it"],
    ["We drop the signs that led to no replies"]] },
  reactivation: { month: "We clean your old list and write to it again.", months: [
    ["Your old list comes in and we check it", "You approve the emails", "They go out, and we handle the replies"],
    ["A follow-up to the ones who didn't answer"],
    ["What is left gets a new angle"]] },
};
export const lineFor = (id: string): Line => LINES[id];
