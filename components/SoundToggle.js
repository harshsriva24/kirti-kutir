"use client";

/**
 * SoundToggle - the soft background music and its on/off button in the top bar.
 *
 * The music is a quiet, slow evening by the Ganga (river water, a low drone, a warm pad, a few
 * distant sitar notes, a far-off temple bell). It was made for this site
 * (media-work/pipeline/ambience.py), so there is nothing to license or credit.
 *
 * When it plays: browsers do not allow sound until the visitor has tapped or clicked something.
 * So the music starts, fading in slowly, on the visitor's first tap or click anywhere on the page
 * (not on a key press, so it never surprises someone using a keyboard or screen reader, and not
 * on a link that leaves the site). The first time, a small note under the button says how to turn
 * it off. The button turns it on and off at any time, and the choice is remembered on that
 * device: someone who turned it off will not hear it again. Visitors with "data saver" on do not
 * get it automatically. It goes quiet while the tab is hidden.
 *
 * Where the button sits: top right of the bar on phones (where people look for it; the booking
 * buttons are at the bottom there), next to the logo on larger screens (the booking buttons take
 * the right).
 *
 *   Web Audio   the browser's sound engine. It loops the music with no gap and fades it smoothly
 *               on every phone, including iPhones, where a plain <audio> tag's volume is fixed.
 */
import { useEffect, useRef, useState } from "react";

const SRC = { webm: "/media/a/banaras-sitar.webm?v=3", m4a: "/media/a/banaras-sitar.m4a?v=3" };
const PAD = 1;          // the files carry 1 s of the loop's end before it and 1 s of its start after it
const LOOP = 64;        // seconds of music in the loop
const VOLUME = 0.3;     // the music itself is already soft; this keeps it well in the background
const KEY = "kk-music"; // "off" once the visitor has turned it off, "on" once they turned it on

export default function SoundToggle() {
  const [state, setState] = useState("off");     // off | loading | on
  const [hint, setHint] = useState(false);
  const audio = useRef(null);                    // { ctx, gain, source }
  const wanted = useRef(false);                  // should it be playing right now
  const chosen = useRef(false);                  // has the visitor used the button

  const context = () => {
    if (!audio.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      // on iPhones, play even when the ring/silent switch is on silent, as a video would
      if (navigator.audioSession) navigator.audioSession.type = "playback";
      const ctx = new Ctx();
      const gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(ctx.destination);
      audio.current = { ctx, gain, source: null };
    }
    return audio.current;
  };

  const fade = (to, seconds) => {
    const { ctx, gain } = audio.current;
    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(to, now + seconds);
  };

  const load = async (a) => {
    const opus = new Audio().canPlayType('audio/webm; codecs="opus"') === "probably";
    for (const url of opus ? [SRC.webm, SRC.m4a] : [SRC.m4a, SRC.webm]) {
      try {
        const buffer = await a.ctx.decodeAudioData(await (await fetch(url)).arrayBuffer());
        const source = a.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.loopStart = PAD;
        source.loopEnd = PAD + LOOP;
        source.connect(a.gain);
        source.start(0, PAD);
        a.source = source;
        return true;
      } catch {}
    }
    return false;
  };

  // returns false if the browser did not yet allow sound (then the next tap tries again)
  const play = async (auto) => {
    const a = context();                         // made before any wait, so it counts as the tap
    if (!a) return true;
    await a.ctx.resume().catch(() => {});
    if (a.ctx.state !== "running") return false;
    wanted.current = true;
    if (!a.source) {
      setState("loading");
      if (!(await load(a))) { wanted.current = false; setState("off"); return true; }
    }
    if (!wanted.current) return true;            // turned off while it was loading
    fade(VOLUME, auto ? 6 : 3);
    setState("on");
    if (auto) { setHint(true); setTimeout(() => setHint(false), 6000); }
    return true;
  };

  const stop = () => {
    wanted.current = false;
    setHint(false);
    setState("off");
    const a = audio.current;
    if (!a) return;
    fade(0, 1.2);
    setTimeout(() => { if (!wanted.current && a.ctx.state === "running") a.ctx.suspend(); }, 1400);
  };

  const toggle = () => {
    chosen.current = true;
    const turnOn = !wanted.current;
    try { localStorage.setItem(KEY, turnOn ? "on" : "off"); } catch {}
    if (turnOn) play(false); else stop();
  };

  // start softly on the first tap or click anywhere, unless the visitor turned it off before
  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (saved === "off" || navigator.connection?.saveData) return;
    const opts = { capture: true, passive: true };
    const remove = () => window.removeEventListener("pointerup", onTap, opts);
    const onTap = async (e) => {
      if (chosen.current) return remove();
      if (e.target.closest?.('[data-sound-toggle], a[target="_blank"], a[href^="tel:"]')) return;
      if (await play(true)) remove();
    };
    window.addEventListener("pointerup", onTap, opts);
    return remove;
  }, []);

  // quiet while the tab is hidden, back on return
  useEffect(() => {
    const onVis = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) a.ctx.suspend();
      else if (wanted.current) a.ctx.resume();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => () => audio.current?.ctx.close(), []);

  const on = state === "on";
  return (
    <div className="relative ml-auto md:ml-4">
      <button
        type="button"
        data-sound-toggle
        onClick={toggle}
        aria-pressed={on}
        aria-label="Background music"
        title={on ? "Turn the music off" : "Turn the music on"}
        className={`flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-medium tracking-wide transition-colors ${
          on ? "border-marigold/60 text-marigold" : "border-cream/15 text-cream/75 hover:border-marigold/50 hover:text-cream"
        }`}
      >
        {on ? (
          <span className="kk-eq kk-eq-on" aria-hidden="true"><i /><i /><i /><i /></span>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9h3l5-4v14l-5-4H4z" />
            <path d="M16 9.5l5 5M21 9.5l-5 5" />
          </svg>
        )}
        <span>{state === "loading" ? "Music…" : on ? "Music on" : "Music off"}</span>
      </button>
      {hint && (
        <span role="status" className="absolute right-0 top-full mt-2 whitespace-nowrap rounded-full bg-teak px-3 py-1.5 text-xs text-cream shadow-lg ring-1 ring-cream/10 md:left-0 md:right-auto">
          Soft music on · tap to turn off
        </span>
      )}
    </div>
  );
}
