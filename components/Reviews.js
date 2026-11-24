import { StarIcon } from "./icons";
import { REVIEWS } from "@/content/reviews";
import { FLAGSHIP, HOST, ratingText } from "@/lib/site";

/**
 * Reviews - real Airbnb reviews only, first name and month, word for word. Long ones show a short
 * quote with "Read more" (a plain HTML details box, so it works without any script).
 */
export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-night kk-wide px-5 py-24 md:px-12 md:py-32">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.6fr]">
        <div>
          <h2 id="reviews-title" className="font-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] text-cream">
            Guest favourite on Airbnb.
          </h2>
          <div className="mt-8 flex items-end gap-4">
            <span className="font-display text-[clamp(4rem,12vw,7.5rem)] leading-none text-marigold">{ratingText(FLAGSHIP.rating)}</span>
            <span className="pb-3 text-cream/80">
              <span className="flex gap-0.5 text-marigold" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} className="h-4 w-4" />)}
              </span>
              <span className="mt-1 block text-sm">{FLAGSHIP.reviews} reviews, whole home</span>
            </span>
          </div>
          <p className="mt-6 max-w-sm text-sm text-dim">
            Harsh is rated {ratingText(HOST.rating)} as a host across {HOST.reviews} reviews. Every review here is copied word for word from Airbnb.
          </p>
        </div>

        <ul className="columns-1 gap-4 sm:columns-2 [&>li]:mb-4">
          {REVIEWS.map((r) => (
            <li key={r.name} className="break-inside-avoid rounded-3xl border border-cream/10 bg-teak p-6">
              <p className="flex gap-0.5 text-marigold">
                {[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} className="h-3.5 w-3.5" />)}
                <span className="sr-only">5 stars</span>
              </p>
              {r.text.length > 140 ? (
                <details className="group mt-3">
                  <summary className="cursor-pointer list-none text-cream [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-xl leading-snug">“{r.quote}…”</span>
                    <span className="mt-2 block text-sm text-marigold group-open:hidden">Read more</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-cream/85">“{r.text}”</p>
                </details>
              ) : (
                <p className="font-display mt-3 text-xl leading-snug text-cream">“{r.text}”</p>
              )}
              <p className="mt-4 text-sm text-dim">{r.name}, {r.month}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
