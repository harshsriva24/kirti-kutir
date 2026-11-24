"use client";

/**
 * Evening - "An evening at Kirti Kutir", told in pictures with the time on each one.
 *
 *   large screens with a mouse: the section is pinned and scrolling down moves the story sideways
 *   phones and tablets:          a row you swipe through with your finger (it snaps to each picture)
 *   "reduce motion" on:          the same swipeable row, no pinning
 */
import { useEffect, useRef, useState } from "react";

function Frame({ m, time, line, className = "" }) {
  return (
    <figure className={`relative shrink-0 overflow-hidden rounded-3xl bg-teak ${className}`}>
      <picture className="block h-full w-full" style={{ backgroundColor: m.colour, backgroundImage: `url(${m.blur})`, backgroundSize: "cover" }}>
        <source type="image/avif" srcSet={m.avif} sizes="(min-width: 1024px) 42vw, 82vw" />
        <source type="image/webp" srcSet={m.webp} sizes="(min-width: 1024px) 42vw, 82vw" />
        <img src={m.fallback} alt={m.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: m.focus }} />
      </picture>
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 via-night/50 to-transparent p-5 pt-16">
        <p className="font-display text-3xl text-marigold">{time}</p>
        <p className="mt-1 text-cream/90">{line}</p>
      </figcaption>
    </figure>
  );
}

export default function Evening({ moments }) {
  const section = useRef(null);
  const track = useRef(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const decide = () => setPinned(mq.matches);
    decide();
    mq.addEventListener?.("change", decide);
    return () => mq.removeEventListener?.("change", decide);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const el = section.current, tr = track.current;
    const size = () => {
      const extra = Math.max(0, tr.scrollWidth - window.innerWidth);
      el.style.height = `${window.innerHeight + extra}px`;
      return extra;
    };
    let extra = size();
    const move = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight)));
      tr.style.transform = `translate3d(${-p * extra}px,0,0)`;
    };
    const onResize = () => { extra = size(); move(); };
    move();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", onResize);
      el.style.height = "";
      tr.style.transform = "";
    };
  }, [pinned]);

  const heading = (
    <div className="kk-wide px-5 md:px-12">
      <h2 id="evening-title" className={`font-display leading-[1.04] text-cream ${pinned ? "max-w-5xl text-[clamp(2rem,min(4.5vw,7.5vh),4rem)]" : "max-w-2xl text-[clamp(2rem,5.5vw,4rem)]"}`}>
        The ghats are loud. The evenings here are not.
      </h2>
    </div>
  );

  if (pinned) {
    return (
      <section ref={section} id="evening" aria-labelledby="evening-title" className="relative bg-night">
        <div className="kk-stage flex flex-col justify-center gap-8 overflow-hidden py-8">
          {heading}
          <div ref={track} className="flex gap-6 pl-12 pr-[20vw] will-change-transform">
            {/* sized from the space below the top bar, so heading and pictures always fit together */}
            {moments.map((m) => <Frame key={m.time} {...m} className="h-[calc((100svh-var(--bar))*0.56)] w-[38vw] max-w-[640px]" />)}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="evening" aria-labelledby="evening-title" className="bg-night py-24">
      {heading}
      <div className="kk-hscroll mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 kk-wide px-5 pb-4 md:scroll-px-12 md:px-12"
        tabIndex={0} aria-label="Photos of an evening, scroll sideways">
        {moments.map((m) => <Frame key={m.time} {...m} className="aspect-[4/5] w-[82vw] max-w-[420px] snap-start md:w-[46vw]" />)}
      </div>
    </section>
  );
}
