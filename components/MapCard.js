"use client";

/**
 * MapCard - a Google map that only loads when the visitor asks for it. Until then nothing is sent
 * to Google, the page stays fast, and there is no cookie banner to show.
 */
import { useState } from "react";

export default function MapCard({ embed, link }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-cream/10 bg-teak md:aspect-auto md:h-full md:min-h-[420px]">
      {on ? (
        <iframe title="Map of Kirti Kutir, Indranagar, Chitaipur, Varanasi" src={embed} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-marigold" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
          <p className="font-display text-2xl text-cream">Indranagar, Chitaipur</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => setOn(true)} className="h-11 rounded-full bg-marigold px-5 text-sm font-semibold text-night">Show the map</button>
            <a href={link} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center rounded-full border border-cream/30 px-5 text-sm text-cream">Open in Google Maps</a>
          </div>
          <p className="text-xs text-dim">The map is loaded from Google only if you tap.</p>
        </div>
      )}
    </div>
  );
}
