/**
 * robots.txt - tells search engines and AI assistants they are welcome, and where the map of the
 * site is. Next.js turns this into /robots.txt when the site is built.
 *
 * Everything is allowed. A homestay has nothing to hide from a crawler, and blocking the AI
 * crawlers (GPTBot, ClaudeBot, PerplexityBot and the rest) would only keep Kirti Kutir out of the
 * answers people now get from ChatGPT, Perplexity and Google's AI summaries.
 */
// the site is exported as plain files, so this is worked out once at build time, not per request
export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4180";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
