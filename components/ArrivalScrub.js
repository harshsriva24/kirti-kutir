"use client";

/**
 * ArrivalScrub - the arrival sequence.
 *
 * As the visitor scrolls, the drone shot moves with the scroll (down: the camera glides in from the
 * rooftops to the balcony; up: it pulls back). At the end, Harsh is on the balcony and his
 * introduction fades in.
 *
 * HOW, and why it does not lag: the shot is a series of still pictures (made by
 * media-work/pipeline/arrival_frames.py) drawn onto a canvas. Picking a picture is instant, unlike
 * jumping around inside a video file. Between two pictures the next one is blended in, so the motion
 * stays smooth even between frames.
 *
 *  - Phones get smaller pictures (and fewer of them); computers get sharper ones.
 *  - The pictures load after the opening animation, coarse first (every 8th) and then filling in,
 *    so scrolling works almost at once and gets smoother as more arrive.
 *  - On a narrow phone screen only a slice of each picture fits; the slice follows Harsh.
 *  - When the camera has arrived, a sharp version of the last picture is shown under the words.
 *  - "Reduce motion" on: no moving shot, just the last picture and the words.
 */
import { useEffect, useRef, useState } from "react";

const FILM_ENDS_AT = 0.8; // the shot finishes at 80% of the scroll; the words take the rest

function coverRect(cw, ch, iw, ih, fx, fy) {
  const s = Math.max(cw / iw, ch / ih);
  const w = iw * s, h = ih * s;
  // keep the focus point (fx, fy, in 0..1 of the picture) as near the middle as the edges allow
  const x = Math.min(0, Math.max(cw - w, cw / 2 - fx * w));
  const y = Math.min(0, Math.max(ch - h, ch / 2 - fy * h));
  return [x, y, w, h];
}

export default function ArrivalScrub({ seq, end, alt, children }) {
  const section = useRef(null);
  const canvas = useRef(null);
  const [still, setStill] = useState(false);      // true = show the sharp last picture
  const [reduce, setReduce] = useState(false);
  const [firstSrc, setFirstSrc] = useState(null);

  useEffect(() => {
    const el = section.current;
    const cv = canvas.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduce(true);
      setStill(true);
      el.style.setProperty("--text", "1");
      return;
    }
    const small = window.innerWidth < 900 || navigator.connection?.saveData;
    const set = small ? seq.sets.find((s) => s.width < 1000) : seq.sets.find((s) => s.width >= 1000);
    const count = set.count;
    const url = (k) => `${set.path}${String(k).padStart(4, "0")}.webp`;
    setFirstSrc(url(0));

    const imgs = new Array(count).fill(null);
    let target = 0, cur = 0, raf = 0, running = false, dirty = true, loading = false;
    const ctx = cv.getContext("2d", { alpha: false });

    // ---- sizing ------------------------------------------------------------------------
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      dirty = true;
    };
    fit();

    // ---- loading: coarse first, then fill in ----------------------------------------------
    const order = [];
    const seen = new Set();
    for (const step of [8, 4, 2, 1]) {
      for (let k = 0; k < count; k += step) if (!seen.has(k)) { seen.add(k); order.push(k); }
    }
    if (!seen.has(count - 1)) order.push(count - 1);
    const load = () => {
      if (loading) return;
      loading = true;
      let next = 0, active = 0;
      const pump = () => {
        while (active < 6 && next < order.length) {
          const k = order[next++];
          const im = new Image();
          im.decoding = "async";
          im.src = url(k);
          active++;
          const done = () => { active--; imgs[k] = im; dirty = true; pump(); };
          (im.decode ? im.decode() : Promise.resolve()).then(done, () => { active--; pump(); });
        }
      };
      pump();
    };

    // ---- drawing -------------------------------------------------------------------------
    const nearest = (k, dir) => {
      for (let j = k; j >= 0 && j < count; j += dir) if (imgs[j]) return j;
      return -1;
    };
    const draw = () => {
      const f = cur * (count - 1);
      const lo = Math.floor(f), frac = f - lo;
      let a = nearest(lo, -1);
      if (a < 0) a = nearest(lo, 1);
      if (a < 0) return;
      let b = nearest(Math.min(lo + 1, count - 1), 1);
      const [fx, fy] = set.focus[Math.round(f)] || [55, 52];
      const r = coverRect(cv.width, cv.height, set.width, set.height, fx / 100, fy / 100);
      ctx.globalAlpha = 1;
      ctx.drawImage(imgs[a], r[0], r[1], r[2], r[3]);
      if (b > a && frac > 0.01 && b - a <= 2) {
        ctx.globalAlpha = (f - a) / (b - a);
        ctx.drawImage(imgs[b], r[0], r[1], r[2], r[3]);
        ctx.globalAlpha = 1;
      }
    };

    // ---- scroll -> position ------------------------------------------------------------------
    const measure = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight)));
      target = Math.min(p / FILM_ENDS_AT, 1);
      const text = Math.max(0, Math.min(1, (p - FILM_ENDS_AT + 0.06) / 0.16));
      el.style.setProperty("--text", text.toFixed(3));
      el.style.setProperty("--film", target.toFixed(3));
      if (!running) start();
    };
    const tick = () => {
      const d = target - cur;
      cur = Math.abs(d) < 0.0005 ? target : cur + d * 0.3;       // quick, but never jerky
      if (Math.abs(d) > 0.0001 || dirty) {
        draw();
        dirty = false;
      }
      setStill(cur > 0.997 && !!imgs[count - 1]);
      if (Math.abs(target - cur) < 0.0001 && !dirty) { running = false; return; }
      raf = requestAnimationFrame(tick);
    };
    const start = () => { running = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };

    // start loading after the opening animation, once the visitor is near
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || !document.documentElement.hasAttribute("data-intro-done")) return;
      near.disconnect();
      load();
    }, { rootMargin: "80% 0px" });
    const watch = () => near.observe(el);
    if (document.documentElement.hasAttribute("data-intro-done")) watch();
    else window.addEventListener("kk:intro-done", watch, { once: true });

    const onResize = () => { fit(); measure(); start(); };
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", onResize);
    measure();

    return () => {
      cancelAnimationFrame(raf);
      near.disconnect();
      window.removeEventListener("kk:intro-done", watch);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", onResize);
    };
  }, [seq]);

  const endFocus = seq.sets[0].focus[seq.sets[0].focus.length - 1];
  return (
    <section
      ref={section}
      id="arrival"
      aria-labelledby="arrival-title"
      className="kk-arrival relative"
      style={{ "--text": 0, "--film": 0 }}
    >
      <div className="kk-stage overflow-hidden bg-night">
        {firstSrc && !reduce && (
          // the first picture, shown underneath until the canvas has drawn
          <img src={firstSrc} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <picture
          className={`absolute inset-0 transition-opacity duration-500 ${still ? "opacity-100" : "opacity-0"}`}
          aria-hidden={!still}
        >
          <source type="image/avif" srcSet={end.avif} sizes="100vw" />
          <source type="image/webp" srcSet={end.webp} sizes="100vw" />
          <img
            src={end.fallback}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover"
            style={{ objectPosition: `${endFocus[0]}% ${endFocus[1]}%` }}
          />
        </picture>

        {/* darkens the picture behind the words, only as much as needed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgb(var(--night-rgb) / .94) 0%, rgb(var(--night-rgb) / .72) 34%, rgb(var(--night-rgb) / .1) 62%, rgb(var(--night-rgb) / 0) 100%)",
            opacity: "calc(0.25 + var(--text) * 0.75)",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-night/35 to-transparent" />

        <div
          className="kk-wide absolute inset-x-0 bottom-0 px-5 pb-28 md:px-12 md:pb-16 [@media(max-height:560px)]:md:pb-6"
          style={{ opacity: "var(--text)", transform: "translateY(calc((1 - var(--text)) * 28px))" }}
        >
          {children}
        </div>

        {/* a thin progress line, so it is clear that scrolling moves the shot */}
        <div aria-hidden="true" className="absolute left-5 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-cream/15 md:block">
          <div className="w-px bg-marigold" style={{ height: "calc(var(--film) * 100%)" }} />
        </div>
      </div>
    </section>
  );
}
