import { FAQ_GROUPS, FAQ_FLAT } from "@/content/faq";
import { WHATSAPP_URL } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/**
 * Faq - the questions guests actually ask, answered plainly.
 *
 * Each question opens and closes on a tap. The answers are written into the page as ordinary
 * text whether a question is open or shut, so a search engine, a screen reader and an AI
 * assistant all read the whole thing without touching anything.
 *
 * It also writes the same questions and answers a second time, as data (FAQPage), which is the
 * form Google and the AI assistants prefer to quote from. The two must always say the same
 * thing: both are generated from content/faq.js, so they cannot drift apart.
 *
 * <details> and <summary> are the browser's own open-and-close pair. Using them instead of our
 * own means keyboard, screen reader and the browser's find-on-page all work for free.
 */
function faqData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_FLAT.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  // written into the page as text; "<" is escaped so the text can never be read as HTML
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-cream text-night">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqData() }} />

      <div className="kk-wide px-5 pb-24 pt-4 md:px-12 md:pb-32">
        <h2 id="faq-title" className="font-display max-w-3xl text-[clamp(2rem,5.5vw,4rem)] leading-[1.04]">
          Before you ask.
        </h2>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-night/70">
          Everything guests message about, answered by Harsh. If something is not here, ask him.
        </p>

        {/*
          One column, not two. The four groups hold different numbers of questions, so side by
          side they left a hole under the short one, and opening an answer pushed one column down
          while the other stayed put. A single column reads straight down and never shifts
          sideways; the width is capped so the answers stay comfortable to read.
        */}
        <div className="mt-14 max-w-3xl">
          {FAQ_GROUPS.map((group) => (
            <div key={group.id} className="mt-14 first:mt-0">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-marigold-ink">{group.title}</h3>
              <div className="mt-4 border-t border-night/15">
                {group.items.map(({ q, a }) => (
                  <details key={q} className="kk-faq border-b border-night/15">
                    <summary className="flex cursor-pointer list-none items-start gap-5 py-4 text-[17px] font-medium leading-snug">
                      <span className="flex-1">{q}</span>
                      <span aria-hidden="true" className="kk-faq-mark mt-1.5 shrink-0 text-night/40" />
                    </summary>
                    <p className="max-w-[62ch] pb-5 text-[15px] leading-relaxed text-night/75">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-14 inline-flex h-12 items-center gap-2 rounded-full bg-night px-6 text-[15px] font-medium text-cream transition-colors hover:bg-teak"
        >
          <WhatsAppIcon className="h-[18px] w-[18px] text-whatsapp" /> Ask Harsh something else
        </a>
      </div>
    </section>
  );
}
