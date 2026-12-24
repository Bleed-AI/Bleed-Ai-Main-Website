export type LogoKey = "openai" | "claude" | "perplexity" | "gemini" | "google";

export const LOGO_NAME: Record<LogoKey, string> = { openai: "ChatGPT", claude: "Claude", perplexity: "Perplexity", gemini: "Gemini", google: "Google AI Overviews" };
/** The original full-colour marks. Files live in public/images/brand (Gemini from Wikimedia Commons, Google_Gemini_icon_2025.svg). Never a mono icon. */
const SRC: Record<LogoKey, string> = {
  openai: "/images/brand/chatgpt.png",
  claude: "/images/brand/claude.png",
  perplexity: "/images/brand/perplexity.png",
  gemini: "/images/brand/gemini.svg",
  google: "/images/brand/google.png",
};

/** One AI assistant mark in its own colours. Decorative unless `label` is set. */
export default function GeoLogo({ k, size = 28, label }: { k: LogoKey; size?: number; label?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={SRC[k]} width={size} height={size} alt={label ?? ""} aria-hidden={label ? undefined : true} data-k={k} decoding="async" style={{ flex: "none", borderRadius: k === "gemini" ? 0 : "22%", objectFit: "contain" }} />
  );
}
