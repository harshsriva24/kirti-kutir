"use client";

/**
 * Preloader - the opening moment.
 *
 * A dark screen. The marigold logo is traced letter by letter, then filled in. A lamp
 * "switches on" behind it with a small flicker, and a circle of light grows from the middle
 * and reveals the page underneath.
 *
 * The animation itself is pure CSS (see "the opening animation" in app/globals.css), so it
 * starts drawing before any script has downloaded. This file only:
 *   - tells the rest of the page when the reveal starts ("kk:reveal") and ends ("kk:intro-done")
 *   - lets a tap or any key skip it
 *   - remembers that it has played, so it does not play again in the same visit
 * People whose device asks for less motion never see it (decided in app/layout.js).
 */
import { useEffect, useRef } from "react";
import Logo from "./Logo";

const REVEAL_AT_MS = 2550; // must match the kk-pre-reveal delay in globals.css

function markDone() {
  document.documentElement.setAttribute("data-intro-done", "");
  try {
    sessionStorage.setItem("kk-intro", "1");
  } catch {
    /* private browsing: fine, the intro simply plays again next time */
  }
  window.dispatchEvent(new Event("kk:intro-done"));
}

export default function Preloader() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (html.getAttribute("data-intro") === "skip" || getComputedStyle(el).display === "none") {
      window.dispatchEvent(new Event("kk:reveal"));
      markDone();
      return;
    }

    // a reload normally returns to the last scroll position; the intro always starts at the top
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // time already spent since the page started (the CSS animation began with the first paint)
    const elapsed = performance.now();
    let revealed = false;
    let finished = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.dispatchEvent(new Event("kk:reveal"));
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      reveal();
      el.style.display = "none";
      markDone();
    };
    const revealTimer = setTimeout(reveal, Math.max(0, REVEAL_AT_MS - elapsed));
    const onEnd = (e) => {
      if (e.animationName === "kk-pre-gone" || e.animationName === "kk-pre-skip") finish();
    };
    el.addEventListener("animationend", onEnd);

    const skip = () => {
      if (finished) return;
      el.classList.add("is-skipping");
      reveal();
    };
    el.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);

    return () => {
      clearTimeout(revealTimer);
      el.removeEventListener("animationend", onEnd);
      el.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  return (
    <div ref={root} className="kk-preloader" aria-hidden="true">
      <div className="kk-pre-glow" />
      <div className="kk-pre-inner">
        <Logo className="kk-pre-logo" draw decorative />
      </div>
      <span className="kk-pre-skip">Tap to skip</span>
    </div>
  );
}
