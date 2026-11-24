"use client";

/**
 * HeroVideo - the drone film behind the first screen.
 *
 * A still picture (the poster) sits behind the film. It is hidden behind the opening animation
 * for the first seconds, so it is fetched a moment after the page starts (not in the same rush
 * as everything else), and is ready well before the reveal. The film starts when the opening
 * animation reveals the page, loops quietly, and dims for a
 * moment at the loop point so the jump back to the start is not noticed. It does not start
 * at all if the visitor has "data saver" on or asked their device for less motion.
 */
import { useEffect, useRef, useState } from "react";

export default function HeroVideo({ sources, poster, alt }) {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [dim, setDim] = useState(false);
  const [showPoster, setShowPoster] = useState(false);

  useEffect(() => {
    // intro skipped: show the still at once; otherwise fetch it shortly after the page starts
    if (document.documentElement.hasAttribute("data-intro-done")) return setShowPoster(true);
    const t = setTimeout(() => setShowPoster(true), 700);
    const now = () => setShowPoster(true);
    window.addEventListener("kk:reveal", now, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("kk:reveal", now); };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData;
    if (reduce || saveData) return;

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      v.load(); // the film is only fetched now, after the first screen is ready
      v.play().catch(() => {}); // some browsers refuse autoplay; the still picture stays
    };
    if (document.documentElement.hasAttribute("data-intro-done")) start();
    window.addEventListener("kk:reveal", start);

    const onPlaying = () => setPlaying(true);
    const onTime = () => {
      if (!v.duration) return;
      setDim(v.currentTime > v.duration - 0.9 || v.currentTime < 0.35);
    };
    v.addEventListener("playing", onPlaying);
    v.addEventListener("timeupdate", onTime);

    // pause when scrolled out of view, to save battery and data
    const io = new IntersectionObserver(([e]) => {
      if (!started) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);

    return () => {
      window.removeEventListener("kk:reveal", start);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("timeupdate", onTime);
      io.disconnect();
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-night">
      {/* the still picture; also what search engines and slow connections see */}
      {showPoster ? (
        <picture>
          <source type="image/avif" srcSet={poster.avif} sizes="100vw" />
          <source type="image/webp" srcSet={poster.webp} sizes="100vw" />
          <img src={poster.fallback} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
        </picture>
      ) : (
        <noscript>
          <img src={poster.fallback} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
        </noscript>
      )}
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          playing ? (dim ? "opacity-40" : "opacity-100") : "opacity-0"
        }`}
      >
        {sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} media={s.media} />
        ))}
      </video>
    </div>
  );
}
