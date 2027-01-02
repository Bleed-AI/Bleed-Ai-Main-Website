import { ASK } from "../outbound/data";
/** The six parts of outbound, in the order they happen. One list feeds the picture, the index, the beats and the sections below. No prices on this page (Taha, 2 January 2027). */
export const PARTS = [
  { id: "companies", pin: "Find the buyers", pinShort: "Buyers", beat: "You choose. We find them.", line: "You say who fits. We throw out the companies that don’t, and find the person who decides.", more: "What one database misses" },
  { id: "reason", pin: "Find a reason to write", pinShort: "Reason", beat: "We find a reason to write today.", line: "New jobs, a second site, a new boss. Something just happened there, and it goes in the first line.", more: "See one built" },
  { id: "email", pin: "Write the email", pinShort: "Email", beat: "We write the email.", line: "Short, and about them. It goes out from domains set up for it, never from your own.", more: "Why short wins" },
  { id: "linkedin", pin: "Say hello on LinkedIn", pinShort: "LinkedIn", beat: "We say hello on LinkedIn.", line: "An invitation from your profile, in words you approved. When they answer in one place, everything else stops.", more: "How the two work together" },
  { id: "penn", pin: "Our AI answers", pinShort: "AI answers", beat: "Penn answers.", line: "Penn is our AI agent. He replies to the easy emails, day and night, and asks you about the hard ones.", more: "See what comes back" },
  { id: "plan", pin: "Change the plan", pinShort: "New plan", beat: "Then we change the plan.", line: "Every month we read what came back. What worked gets more. What didn’t goes.", more: "Three things we changed" },
] as const;
export const END = { beat: "You take the call.", line: "With somebody you picked, who asked to talk.", ask: ASK };
