"use client";

/**
 * BookingBar - the booking buttons that stay on screen the whole time.
 *
 *   phone:    a slim bar along the bottom: "Book on Airbnb" and a WhatsApp button
 *   computer: a small pill in the top-right corner with the same two buttons
 *
 * "Book on Airbnb" opens a short menu of the three ways to stay (entire 3BHK, 2BHK, 1BHK),
 * each with its facts from the Airbnb listing and a link to that listing. The hero's
 * "Book on Airbnb" button opens the same menu (it sends a "kk:book" signal).
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, CloseIcon, StarIcon, WhatsAppIcon } from "./icons";
import { track } from "@/lib/track";

export default function BookingBar({ stays, whatsappUrl }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const opener = useRef(null);
  const panel = useRef(null);

  // appear once the opening animation has finished
  useEffect(() => {
    const show = () => setShown(true);
    if (document.documentElement.hasAttribute("data-intro-done")) show();
    window.addEventListener("kk:intro-done", show);
    return () => window.removeEventListener("kk:intro-done", show);
  }, []);

  const openMenu = useCallback((from) => {
    opener.current = document.activeElement;
    setOpen(true);
    track("book_menu_open", { from });
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    opener.current?.focus?.();
  }, []);

  // other buttons on the page (e.g. in the hero) ask for the menu with a "kk:book" signal
  useEffect(() => {
    const onBook = (e) => openMenu(e.detail?.from || "page");
    window.addEventListener("kk:book", onBook);
    return () => window.removeEventListener("kk:book", onBook);
  }, [openMenu]);

  // while the menu is open: Esc closes it, the page behind stops scrolling, focus moves inside
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll("a[href], button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    panel.current?.querySelector("a[href]")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open, closeMenu]);

  return (
    <>
      {/* ---------- computer: pill in the top-right corner ---------- */}
      <div
        style={{ top: "calc(var(--bar) / 2)" }}
        className={`fixed right-4 z-50 hidden items-center gap-1 rounded-full border border-cream/15 bg-night/60 p-1 transition-[translate,scale,opacity] duration-700 md:right-6 md:flex [@media(max-height:560px)]:scale-90 ${
          shown ? "-translate-y-1/2 opacity-100" : "-translate-y-[80%] pointer-events-none opacity-0"
        }`}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { from: "bar" })}
          className="flex h-10 items-center gap-2 rounded-full px-4 text-sm text-cream/90 transition-colors hover:bg-cream/10"
        >
          <WhatsAppIcon className="h-[18px] w-[18px] text-whatsapp" />
          <span>WhatsApp Harsh</span>
        </a>
        <button
          type="button"
          onClick={() => openMenu("bar")}
          aria-expanded={open}
          aria-haspopup="dialog"
          className="flex h-10 items-center gap-1.5 rounded-full bg-marigold px-5 text-sm font-semibold text-night transition-colors duration-200 hover:bg-glow"
        >
          Book on Airbnb <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {/* ---------- phone: bar along the bottom ---------- */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-cream/10 bg-night/85 px-4 pt-3 backdrop-blur-md transition-transform duration-700 md:hidden ${
          shown ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
      >
        <button
          type="button"
          onClick={() => openMenu("bar")}
          aria-expanded={open}
          aria-haspopup="dialog"
          className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-marigold text-[15px] font-semibold text-night active:scale-[0.98]"
        >
          Book on Airbnb <ChevronDown className="h-4 w-4" />
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Harsh"
          onClick={() => track("whatsapp_click", { from: "bar" })}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-whatsapp"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>

      {/* ---------- the menu of three stays ---------- */}
      {open && (
        <div className="fixed inset-0 z-[70]" role="presentation">
          <button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            onClick={closeMenu}
            className="absolute inset-0 h-full w-full cursor-default bg-night/60 backdrop-blur-[2px]"
          />
          <div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="stay-menu-title"
            data-lenis-prevent
            className="absolute inset-x-0 bottom-0 max-h-[88svh] overflow-y-auto overscroll-contain rounded-t-3xl border border-cream/10 bg-teak p-5 pb-[max(20px,env(safe-area-inset-bottom))] shadow-2xl md:inset-x-auto md:bottom-auto md:right-5 md:top-[calc(var(--bar)+10px)] md:max-h-[calc(100svh-var(--bar)-20px)] md:w-[400px] md:rounded-3xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 id="stay-menu-title" className="font-display text-2xl text-cream">
                Choose your stay
              </h2>
              <button
                type="button"
                onClick={closeMenu}
                className="flex h-10 w-10 items-center justify-center rounded-full text-cream/80 hover:bg-cream/10"
                aria-label="Close"
              >
                <CloseIcon />
              </button>
            </div>
            <ul className="space-y-3">
              {stays.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("airbnb_click", { stay: s.id, from: "menu" })}
                    className="group block rounded-2xl border border-cream/10 bg-night/40 p-4 transition-colors hover:border-marigold/60 hover:bg-night/70"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-xl text-cream">
                          {s.name}
                          {s.favourite && (
                            <span className="ml-2 align-middle rounded-full bg-marigold/15 px-2 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-marigold">
                              Most loved
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-sm text-dim">
                          Up to {s.guests} guests · {s.detail}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-sm text-cream/85">
                          <StarIcon className="h-3.5 w-3.5 text-marigold" />
                          {s.rating} · {s.reviews} reviews
                          {s.favourite && " · Guest favourite"}
                        </p>
                        <p className="mt-1 text-xs text-dim">Check-in {s.checkIn}</p>
                      </div>
                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-marigold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-center text-xs text-dim">Dates and prices are shown on Airbnb. Every stay checks out before 10 am.</p>
          </div>
        </div>
      )}
    </>
  );
}
