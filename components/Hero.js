import HeroVideo from "./HeroVideo";
import BookButton from "./BookButton";
import { COPY } from "@/content/copy";
import { FLAGSHIP, distance, posterSet, ratingText, videoSources } from "@/lib/site";

/**
 * Hero - the first screen: the drone film at dusk, the headline, the three true facts that
 * matter most, and the two main buttons.
 */
export default function Hero() {
  const c = COPY.hero;
  const station = distance("Banaras Railway Station (BSBS)");
  const facts = [
    `${FLAGSHIP.bedrooms} bedrooms`,
    `${station.minutes} min from Banaras Station by road`,
    FLAGSHIP.guest_favourite ? `Guest favourite on Airbnb · ${ratingText(FLAGSHIP.rating)}` : null,
  ].filter(Boolean);

  return (
    <section id="top" aria-labelledby="hero-title" className="kk-screen relative min-h-[440px] w-full overflow-hidden">
      <HeroVideo
        sources={videoSources("hero-skyline")}
        poster={posterSet("hero-skyline")}
        alt="The rooftops of Indranagar, Varanasi, at dusk, seen from the air"
      />

      {/* darker at the bottom-left, where the words sit */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgb(var(--night-rgb) / .92) 0%, rgb(var(--night-rgb) / .55) 38%, rgb(var(--night-rgb) / .08) 70%), linear-gradient(to right, rgb(var(--night-rgb) / .55), rgb(var(--night-rgb) / 0) 60%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night/60 to-transparent" />

      <div className="relative flex h-full flex-col justify-end kk-wide px-5 pb-28 md:px-12 md:pb-16">
        <p className="kk-fade mb-4 text-xs font-medium uppercase tracking-[0.22em] text-marigold/90" style={{ "--i": 0 }}>
          {c.eyebrow}
        </p>
        <h1 id="hero-title" className="font-display text-[clamp(2.2rem,min(9vw,11.5vh),7rem)] leading-[0.98] text-cream">
          {c.title.map((line, i) => (
            <span key={line} className="kk-line" style={{ "--i": i }}>
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <ul className="kk-fade mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[15px] text-cream/85 md:text-base" style={{ "--i": 1 }}>
          {facts.map((f, i) => (
            <li key={f} className="flex items-center gap-4">
              {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-marigold/80" />}
              {f}
            </li>
          ))}
        </ul>

        <div className="kk-fade mt-7 flex flex-wrap gap-3" style={{ "--i": 2 }}>
          <a
            href="#plan"
            className="inline-flex h-12 items-center rounded-full bg-marigold px-7 text-[15px] font-semibold text-night transition-colors duration-200 hover:bg-glow"
          >
            Plan your trip
          </a>
          <BookButton
            href={FLAGSHIP.url}
            from="hero"
            className="inline-flex h-12 items-center rounded-full border border-cream/30 bg-night/30 px-7 text-[15px] font-medium text-cream backdrop-blur-sm transition-colors hover:border-cream/60 hover:bg-night/50"
          >
            {c.book}
          </BookButton>
          <a
            href="#tour"
            className="inline-flex h-12 items-center rounded-full border border-cream/30 bg-night/30 px-7 text-[15px] font-medium text-cream backdrop-blur-sm transition-colors hover:border-cream/60 hover:bg-night/50"
          >
            {c.tour}
          </a>
        </div>
      </div>

      {/* a quiet hint that there is more below */}
      <div aria-hidden="true" className="kk-fade absolute bottom-6 right-6 hidden items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-cream/60 md:flex" style={{ "--i": 3 }}>
        Scroll
        <span className="relative block h-10 w-px overflow-hidden bg-cream/20">
          <span className="absolute inset-x-0 top-0 h-4 animate-[kk-scroll_1.8s_ease-in-out_infinite] bg-marigold" />
        </span>
      </div>
    </section>
  );
}
