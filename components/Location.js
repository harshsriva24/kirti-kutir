import MapCard from "./MapCard";
import { LOCAL, MAP_EMBED, MAP_LINK } from "@/lib/site";

/**
 * Location - where we are, honestly. Distances are Google Maps driving times checked on
 * 29 September 2026 in light traffic (content/airbnb_specs.json, "not_from_airbnb").
 * The Airbnb listings say "near the ghats"; the site does not repeat that.
 */
export default function Location() {
  const d = Object.entries(LOCAL.distances_by_road).filter(([k]) => !k.startsWith("_"));
  return (
    <section id="location" aria-labelledby="location-title" className="bg-night kk-wide px-5 py-24 md:px-12 md:py-32">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 id="location-title" className="font-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] text-cream">
            Seventeen minutes from Assi Ghat. A world away from the noise.
          </h2>
          <p className="mt-4 max-w-md text-cream/80">
            A quiet family colony in {LOCAL.address_area.split(",").slice(0, 2).join(",")}, with free parking. These are driving times; allow extra time in the evening and on festival days.
          </p>
          <table className="mt-8 w-full max-w-lg text-left tabular-nums">
            <caption className="sr-only">Driving time and distance from Kirti Kutir</caption>
            <thead>
              <tr className="text-xs uppercase tracking-[0.14em] text-dim">
                <th className="pb-2 font-medium">Place</th>
                <th className="pb-2 text-right font-medium">By road</th>
                <th className="pb-2 text-right font-medium">Distance</th>
              </tr>
            </thead>
            <tbody>
              {d.map(([place, v]) => (
                <tr key={place} className="border-t border-cream/10">
                  <td className="py-3 pr-3 text-cream">{place}</td>
                  <td className="py-3 text-right font-display text-lg text-marigold">about {v.minutes} min</td>
                  <td className="py-3 pl-3 text-right text-sm text-dim">{v.km} km</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <MapCard embed={MAP_EMBED} link={MAP_LINK} />
      </div>
    </section>
  );
}
