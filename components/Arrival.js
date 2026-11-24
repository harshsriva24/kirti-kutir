import ArrivalScrub from "./ArrivalScrub";
import { COPY } from "@/content/copy";
import { HOST, ratingText } from "@/lib/site";
import seq from "@/content/arrival-seq.json";

/**
 * Arrival - the camera descends from the rooftops to the balcony where Harsh is standing,
 * and he introduces himself. The facts under the story come from his Airbnb host profile.
 */
export default function Arrival() {
  const c = COPY.arrival;
  const ends = Object.entries(seq.end).sort((a, b) => Number(a[0]) - Number(b[0]));
  const end = {
    avif: ends.map(([w, e]) => `${e.avif} ${w}w`).join(", "),
    webp: ends.map(([w, e]) => `${e.webp} ${w}w`).join(", "),
    fallback: ends[1][1].webp,
  };

  const stats = [
    { value: ratingText(HOST.rating), label: `host rating, ${HOST.reviews} reviews` },
    { value: `${HOST.years_hosting} years`, label: "hosting on Airbnb" },
    { value: "Within an hour", label: `replies · ${HOST.response_rate} response rate` },
  ];

  return (
    <ArrivalScrub seq={seq} end={end} alt="Harsh on his second-floor balcony with a cup of chai">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.1fr_1fr] md:items-end">
        <div>
          <p lang="hi" className="font-deva text-3xl text-marigold md:text-4xl [@media(max-height:560px)]:text-2xl">
            {c.hindi}
          </p>
          <h2 id="arrival-title" className="font-display mt-2 text-[clamp(2rem,min(6.5vw,11vh),5rem)] leading-[1] text-cream">
            {c.title}
          </h2>
        </div>
        <div className="space-y-4 text-[15px] leading-relaxed text-cream/85 md:text-base">
          {c.story.map((p, i) => (
            // on small phones the third paragraph is left out, so Harsh stays visible behind the words
            <p key={p.slice(0, 24)} className={i === 2 ? "hidden sm:block [@media(max-height:760px)]:hidden" : i === 1 ? "[@media(max-height:700px)]:hidden" : undefined}>{p}</p>
          ))}
        </div>
      </div>
      <dl className="mx-auto mt-8 grid max-w-6xl grid-cols-3 gap-3 border-t border-cream/15 pt-5 [@media(max-height:560px)]:mt-4 [@media(max-height:560px)]:pt-3 max-md:[@media(max-height:700px)]:hidden">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="font-display block text-xl text-marigold md:text-3xl">{s.value}</span>
              <span className="mt-1 block text-xs leading-snug text-dim md:text-sm">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </ArrivalScrub>
  );
}
