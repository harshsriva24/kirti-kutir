"use client";

/**
 * Walkthrough - a guided walk through the flat, stop by stop.
 *
 * There are no 360-degree photos, so this is not a spin-around viewer. Instead:
 *   - each stop fills the screen with a real photo (or clip) of that spot and slowly drifts forward,
 *     like taking a step into the room;
 *   - glowing dots sit on real objects; tapping one opens a close-up;
 *   - moving to the next stop "opens a door" onto it;
 *   - a small floor plan shows where you are; tapping a room goes there;
 *   - the Lamp Room and the Teal Room have a Day / Night switch;
 *   - every stop has a "Walk in" clip, filmed walking through that doorway.
 *
 * Ways to move: scroll (the section is tall and the stops change as you scroll through it), swipe
 * left or right, the arrow keys, or the Back / Next buttons.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import LoopVideo from "./LoopVideo";
import { CloseIcon, PlayIcon } from "./icons";

const STEP_SVH = 80; // how much scrolling each stop takes, in percent of the screen height

// ---------------------------------------------------------------------------------------------
// where a point on a photo lands on screen, when the photo is cropped to fill the stage
function place(stage, ratio, focus, x, y) {
  const [fx, fy] = focus.split(" ").map((v) => parseFloat(v) / 100);
  const s = Math.max(stage.w / ratio, stage.h);            // photo height after scaling (width = ratio * height)
  const w = s * ratio, h = s;
  const ox = (stage.w - w) * fx, oy = (stage.h - h) * fy;   // how object-position shifts it
  return [ox + (x / 100) * w, oy + (y / 100) * h];
}

function Media({ m, sizes = "100vw", active = true, className = "", style }) {
  if (m.kind === "clip") {
    return <LoopVideo sources={m.sources} poster={m.poster} label={m.alt || "Video"} className={className} eager={active} />;
  }
  return (
    <picture className={`block ${className}`} style={{ backgroundColor: m.colour, backgroundImage: m.blur ? `url(${m.blur})` : undefined, backgroundSize: "cover", ...style }}>
      <source type="image/avif" srcSet={m.avif} sizes={sizes} />
      <source type="image/webp" srcSet={m.webp} sizes={sizes} />
      <img src={m.fallback} alt={m.alt} decoding="async" className="h-full w-full object-cover" style={{ objectPosition: m.focus || "50% 50%" }} />
    </picture>
  );
}

// ---------------------------------------------------------------------------------------------
function Scene({ stop, mode, active, entering, stage, onSpot, avoid = [] }) {
  const base = mode === "night" && stop.night ? stop.night : stop.base;
  const spots = stop.spots.filter((s) => !s.when || s.when === (stop.night ? mode : "day"));
  const portraitMedia = base.ratio < 1;
  const framed = portraitMedia && stage.w > stage.h * 1.05;           // tall picture on a wide screen
  const frameH = stage.h * 0.84, frameW = frameH * base.ratio;
  // on wider screens (tablets, laptops, phones held sideways) the tall picture sits right of centre,
  // so the room's name on the left stays clear
  const frameX = stage.w >= 700 ? Math.min(stage.w - frameW - stage.w * 0.05, Math.max(stage.w * 0.62 - frameW / 2, (stage.w - frameW) / 2)) : (stage.w - frameW) / 2;

  const spotAt = (s) => {
    if (framed) return [frameX + (s.x / 100) * frameW, (stage.h - frameH) / 2 + (s.y / 100) * frameH];
    return place(stage, base.ratio, base.focus || "50% 50%", s.x, s.y);
  };

  return (
    <div className={`absolute inset-0 overflow-hidden bg-night ${entering ? "kk-door" : ""}`} aria-hidden={!active}>
      {framed && (
        // the same picture, blurred, fills the wide screen behind the tall frame
        <div className="absolute inset-0 scale-110 opacity-60 blur-2xl" aria-hidden="true">
          <Media m={{ ...base, kind: "photo", avif: base.avif, webp: base.webp, fallback: base.fallback }} sizes="40vw" className="h-full w-full" />
        </div>
      )}
      <div className={`absolute inset-0 ${active ? "kk-kenburns" : ""}`}>
        {framed ? (
          <div className="absolute top-1/2 -translate-y-1/2 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-cream/10" style={{ left: frameX, width: frameW, height: frameH }}>
            <Media m={base} active={false} sizes={`${Math.round(frameW)}px`} className="h-full w-full" />
          </div>
        ) : (
          <Media m={base} active={false} className="absolute inset-0 h-full w-full" />
        )}
        {active && stage.w > 0 && spots.map((s, k) => {
          const [left, top] = spotAt(s);
          if (left < 24 || top < 24 || left > stage.w - 24 || top > stage.h - 24) return null;
          // a dot (and the label under it) must not sit on the room name or on the buttons
          const box = { l: left - 56, r: left + 56, t: top - 14, b: top + 38 };
          if (avoid.some((a) => box.l < a.r && box.r > a.l && box.t < a.b && box.b > a.t)) return null;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => onSpot(s)}
              className="kk-spot absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left, top, "--d": `${k * 0.12}s` }}
              aria-label={`${s.label}: ${s.text}`}
            >
              <span className="kk-spot-dot" />
              <span className="kk-spot-label">{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
function Plan({ plan, current, onGo, compact }) {
  const [vw, vh] = plan.view;
  const lit = new Set([current.room]);
  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} className="h-auto w-full" role="img" aria-label="Floor plan. Tap a room to go there.">
      {plan.rooms.map((r) => (
        <rect key={r.id} x={r.x} y={r.y} width={r.w} height={r.h} rx="6"
          className={lit.has(r.id) ? "fill-marigold/35 stroke-marigold" : r.kind === "out" ? "fill-curtain/40 stroke-cream/40" : "fill-cream/5 stroke-cream/40"}
          strokeWidth={lit.has(r.id) ? 5 : 3} strokeDasharray={r.sure ? undefined : "10 8"} />
      ))}
      {plan.doors.map((d, i) => (
        <line key={i} x1={d.line[0]} y1={d.line[1]} x2={d.line[2]} y2={d.line[3]} className="stroke-marigold/80" strokeWidth="8" strokeLinecap="round" />
      ))}
      {plan.stops.map((s) => {
        const on = s.n === current.n;
        return (
          <g key={s.n} role="button" tabIndex={0} aria-label={`${s.n} ${s.name}`} className="cursor-pointer focus:outline-none"
            onClick={() => onGo(s.n - 1)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onGo(s.n - 1); } }}>
            <circle cx={s.x} cy={s.y} r={compact ? 26 : 22} className={on ? "fill-marigold" : "fill-night stroke-marigold"} strokeWidth="3" />
            <text x={s.x} y={s.y + 8} textAnchor="middle" className={on ? "fill-night" : "fill-marigold"} style={{ font: "700 24px sans-serif" }}>{s.n}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
export default function Walkthrough({ stops, plan, endHref = "#stay" }) {
  const N = stops.length;
  const section = useRef(null);
  const stageRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(null);
  const [mode, setMode] = useState("night");
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [panel, setPanel] = useState(null);          // what the close-up shows
  const [showPlan, setShowPlan] = useState(false);   // phones: plan opens on request
  const inView = useRef(false);
  const headRef = useRef(null);
  const buttonsRef = useRef(null);
  const planRef = useRef(null);
  const planBtnRef = useRef(null);
  const [avoid, setAvoid] = useState([]);

  // ---- follow the scroll ----------------------------------------------------------------
  useEffect(() => {
    const el = section.current;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(0.9999, -r.top / Math.max(1, r.height - window.innerHeight)));
      const i = Math.min(N - 1, Math.floor(p * N));
      setIndex((old) => (old === i ? old : (setPrev(old), i)));
      inView.current = r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5;
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { window.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [N]);

  // the previous stop stays underneath while the door opens, then it is removed
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), 950);
    return () => clearTimeout(t);
  }, [prev, index]);

  // ---- stage size (for placing the dots) -------------------------------------------------
  useEffect(() => {
    const el = stageRef.current;
    const ro = new ResizeObserver(([e]) => setStage({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ---- where the words and buttons are, so no glowing dot lands on them -------------------
  useLayoutEffect(() => {
    const st = stageRef.current;
    if (!st) return;
    const s = st.getBoundingClientRect();
    const rects = [];
    const add = (el, pad = 10) => {
      if (!el) return;
      // the heading block is measured by its text lines, not its full-width wrapper
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      rects.push({ l: r.left - s.left - pad, r: r.right - s.left + pad, t: r.top - s.top - pad, b: r.bottom - s.top + pad });
    };
    if (headRef.current) [...headRef.current.children].forEach((c) => add(c, 12));
    add(buttonsRef.current);
    add(planRef.current);
    add(planBtnRef.current);
    setAvoid(rects);
  }, [index, mode, stage.w, stage.h]);

  // ---- go to a stop by scrolling to its place ----------------------------------------------
  const go = useCallback((i, opts = {}) => {
    const el = section.current;
    const j = Math.max(0, Math.min(N - 1, i));
    const y = el.offsetTop + ((j + 0.5) / N) * (el.offsetHeight - window.innerHeight);
    setPanel(null);
    // after a swipe, jump straight there (the door animation already shows the move, and a
    // finger's own scrolling would otherwise interrupt a gliding scroll)
    if (opts.instant) { window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y); return; }
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.9 });
    else window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [N]);

  // ---- keys and swipes -----------------------------------------------------------------
  useEffect(() => {
    const onKey = (e) => {
      if (!inView.current || e.target.closest?.("input, textarea")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
      if (e.key === "Escape") setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  // swipes: fingers are followed with touch events (they keep reporting even while the page
  // scrolls), a mouse or pen with pointer events
  const touch = useRef(null);
  const swipe = (start, x, y) => {
    if (!start) return;
    const dx = x - start.x, dy = y - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const next = index + (dx < 0 ? 1 : -1);
      requestAnimationFrame(() => go(next, { instant: true }));
    }
  };
  const onPointerDown = (e) => { if (e.pointerType !== "touch") touch.current = { x: e.clientX, y: e.clientY }; };
  const onPointerUp = (e) => { if (e.pointerType === "touch") return; swipe(touch.current, e.clientX, e.clientY); touch.current = null; };
  const onTouchStart = (e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; };
  const onTouchEnd = (e) => { const t = e.changedTouches[0]; swipe(touch.current, t.clientX, t.clientY); touch.current = null; };

  const stop = stops[index];
  const planStop = plan.stops[index];
  const last = index === N - 1;

  return (
    <section ref={section} id="tour" aria-label="Walk through the flat" className="kk-tour relative" style={{ "--n": N, "--step": STEP_SVH }}>
      <div ref={stageRef} className="kk-stage touch-pan-y overflow-hidden bg-night"
        onPointerDown={onPointerDown} onPointerUp={onPointerUp} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {prev !== null && prev !== index && (
          <Scene key={`p${prev}`} stop={stops[prev]} mode={mode} active={false} entering={false} stage={stage} onSpot={() => {}} />
        )}
        <Scene key={`c${index}`} stop={stop} mode={mode} active entering={prev !== null} stage={stage} onSpot={setPanel} avoid={avoid} />

        {/* shade for legibility */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/75 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-night/90 via-night/40 to-transparent" />

        {/* where you are */}
        <div ref={headRef} className="kk-wide pointer-events-none absolute inset-x-0 top-0 px-5 pt-5 md:px-12 md:pt-8 [@media(max-height:560px)]:pt-3 [&>*]:w-fit">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-marigold" aria-live="polite">
            Stop {index + 1} of {N}
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.7rem,min(6vw,8vh),4rem)] leading-none text-cream">{stop.name}</h2>
          <p className="mt-3 max-w-md text-[15px] text-cream/85 md:text-base [@media(max-height:560px)]:hidden">{stop.line}</p>
        </div>

        {/* controls */}
        <div className="kk-wide absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 px-4 pb-24 sm:px-5 md:px-12 md:pb-10 [@media(max-height:560px)]:md:pb-5">
          <div ref={buttonsRef} className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Back"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 bg-night/50 text-lg text-cream backdrop-blur disabled:opacity-35 sm:w-auto sm:px-5 sm:text-sm">
              <span aria-hidden="true" className="sm:hidden">‹</span><span className="hidden sm:inline">Back</span>
            </button>
            {last ? (
              <a href={endHref} className="flex min-h-11 items-center rounded-full bg-marigold px-5 py-2 text-sm font-semibold text-night">
                <span className="sm:hidden">Want the keys?</span>
                <span className="hidden sm:inline">You’ve seen the whole home. Want the keys?</span>
              </a>
            ) : (
              <button type="button" onClick={() => go(index + 1)} className="h-11 rounded-full bg-marigold px-5 text-sm font-semibold text-night sm:px-6">
                Next<span className="hidden sm:inline">: {stops[index + 1].name}</span>
              </button>
            )}
            {stop.walk && (
              <button type="button" onClick={() => setPanel({ label: "Walk in", text: `Walking into ${stop.name.replace(/^The /, "the ")}.`, media: stop.walk })}
                className="flex h-11 items-center gap-2 rounded-full border border-cream/30 bg-night/50 px-3.5 text-sm text-cream backdrop-blur sm:px-4">
                <PlayIcon className="h-3.5 w-3.5 text-marigold" /> Walk in
              </button>
            )}
            {stop.night && (
              <div className="flex h-11 items-center rounded-full border border-cream/30 bg-night/50 p-1 text-sm backdrop-blur" role="group" aria-label="Light">
                {["day", "night"].map((m) => (
                  <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
                    className={`h-9 rounded-full px-4 capitalize ${mode === m ? "bg-cream text-night" : "text-cream/80"}`}>
                    {m}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* floor plan: always on large screens, on request on phones */}
          <div ref={planRef} className="hidden w-[300px] rounded-2xl border border-cream/10 bg-night/70 p-3 backdrop-blur md:block [@media(max-height:560px)]:md:hidden">
            <Plan plan={plan} current={planStop} onGo={go} />
          </div>
          <button ref={planBtnRef} type="button" onClick={() => setShowPlan(true)}
            className="h-11 rounded-full border border-cream/30 bg-night/50 px-4 text-sm text-cream backdrop-blur md:hidden [@media(max-height:560px)]:md:block">
            <span className="hidden min-[340px]:inline">Floor plan</span><span className="min-[340px]:hidden">Plan</span>
          </button>
        </div>

        {/* phones: the floor plan, full width */}
        {showPlan && (
          <div className="absolute inset-0 z-20 flex items-end justify-center bg-night/70 backdrop-blur-sm" onClick={() => setShowPlan(false)}>
            <div className="w-full max-w-xl rounded-t-3xl bg-teak p-4 pb-28 md:pb-6 [@media(max-height:560px)]:max-w-md [@media(max-height:560px)]:pb-4" onClick={(e) => e.stopPropagation()}>
              <div className="mb-2 flex items-center justify-between">
                <p className="font-display text-xl text-cream">Floor plan</p>
                <button type="button" aria-label="Close" onClick={() => setShowPlan(false)} className="flex h-10 w-10 items-center justify-center rounded-full text-cream"><CloseIcon /></button>
              </div>
              <Plan plan={plan} current={planStop} onGo={(i) => { setShowPlan(false); go(i); }} compact />
              <p className="mt-2 text-xs text-dim">Not to scale. Tap a number to go there.</p>
            </div>
          </div>
        )}

        {/* the close-up */}
        {panel && (
          <div className="absolute inset-0 z-30 flex items-end justify-center bg-night/60 backdrop-blur-sm md:items-center md:justify-end md:p-8" onClick={() => setPanel(null)} role="dialog" aria-modal="true" aria-label={panel.label}>
            <div className="w-full max-w-md overflow-hidden rounded-t-3xl bg-teak shadow-2xl md:rounded-3xl" onClick={(e) => e.stopPropagation()}>
              <div className={`relative ${panel.media.kind === "clip" && panel.media.upright ? "mx-auto aspect-[9/16] max-h-[62svh]" : "aspect-[4/5] max-h-[62svh] w-full"}`}>
                <Media m={panel.media} active sizes="(min-width: 768px) 28rem, 100vw" className="h-full w-full" />
                <button type="button" onClick={() => setPanel(null)} aria-label="Close"
                  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-night/70 text-cream backdrop-blur">
                  <CloseIcon />
                </button>
              </div>
              <div className="p-5 pb-24 md:pb-5">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-marigold">{panel.label}</p>
                <p className="mt-1 text-cream">{panel.text}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
