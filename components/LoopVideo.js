"use client";

/**
 * LoopVideo - a short, silent, looping clip (a room, a lamp, a walk through a door).
 *
 * It only downloads and plays while it is on screen, and pauses when scrolled away, to save data
 * and battery. Even its still preview picture waits until the visitor is getting close, so clips
 * further down the page cost nothing when the page first opens.
 * People who asked their device for less motion, or have "data saver" on, see the still picture
 * with a play button instead.
 */
import { useEffect, useRef, useState } from "react";
import { PlayIcon } from "./icons";

export default function LoopVideo({ sources, poster, label, className = "", fit = "cover", eager = false }) {
  const ref = useRef(null);
  const [manual, setManual] = useState(false);     // true = wait for a tap before playing
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(eager);

  useEffect(() => {
    const v = ref.current;
    // show the preview picture once the clip is within about a screen of view
    const pre = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); pre.disconnect(); } }, { rootMargin: "100% 0px" });
    pre.observe(v);
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
    if (quiet) { setManual(true); return () => pre.disconnect(); }
    let loaded = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!loaded) { loaded = true; v.preload = "auto"; v.load(); }
        v.play().catch(() => setManual(true));
      } else {
        v.pause();
      }
    }, { threshold: 0.35 });
    io.observe(v);
    const on = () => setPlaying(true), off = () => setPlaying(false);
    v.addEventListener("playing", on);
    v.addEventListener("pause", off);
    return () => { pre.disconnect(); io.disconnect(); v.removeEventListener("playing", on); v.removeEventListener("pause", off); };
  }, []);

  return (
    <div className={`relative overflow-hidden bg-teak ${className}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload={eager ? "auto" : "none"}
        poster={near ? poster : undefined}
        aria-label={label}
        className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"}`}
      >
        {sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} media={s.media} />
        ))}
      </video>
      {manual && !playing && (
        <button
          type="button"
          onClick={() => { setManual(false); ref.current.play().catch(() => setManual(true)); }}
          className="absolute inset-0 flex items-center justify-center bg-night/20"
          aria-label={`Play: ${label}`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-marigold text-night shadow-lg">
            <PlayIcon className="h-6 w-6" />
          </span>
        </button>
      )}
    </div>
  );
}
