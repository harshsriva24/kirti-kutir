"use client";

/**
 * SmoothScroll - makes mouse-wheel scrolling glide instead of jump.
 *
 *   Lenis   a small library that smooths scrolling
 *
 * It is downloaded only after the opening animation has finished, so it never slows down the
 * first screen. If the visitor's device is set to "reduce motion", it is not used at all.
 * Other parts of the page can pause it (window.__lenis.stop()), e.g. while a menu is open.
 */
import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis = null;
    let raf = 0;
    let cancelled = false;

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      // links such as "Take the walkthrough" land just below the top bar, not under it
      const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar")) || 56;
      lenis = new Lenis({ lerp: 0.1, anchors: { offset: -bar } });
      window.__lenis = lenis;
      const loop = (time) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    if (document.documentElement.hasAttribute("data-intro-done")) start();
    else window.addEventListener("kk:intro-done", start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("kk:intro-done", start);
      cancelAnimationFrame(raf);
      lenis?.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}
