import Picture from "./Picture";
import { ArrowUpRight, StarIcon } from "./icons";
import { STAYS, ratingText } from "@/lib/site";
import TrackLink from "./TrackLink";

/**
 * ChooseStay - the three ways to stay, each with the facts from its own Airbnb listing and a
 * button straight to it. No prices: those depend on dates and are shown on Airbnb.
 */
const EXTRA = {
  "3bhk": { photo: "hero-living-hall", suits: "Families and groups. The whole home is yours.", badge: "Most loved" },
  "2bhk": { photo: "hero-lamp-room", suits: "A family of four. The listing prefers families.", badge: null },
  "1bhk": { photo: "hero-teal-room", suits: "Two people who want a quiet room.", badge: null },
};

export default function ChooseStay() {
  return (
    <section id="stay" aria-labelledby="stay-title" className="bg-night kk-wide px-5 py-24 md:px-12 md:py-32">
      <h2 id="stay-title" className="font-display max-w-3xl text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] text-cream">
        The whole home, or just a room.
      </h2>
      <ul className="mt-12 grid gap-4 md:[grid-template-columns:var(--stay-cols)]"
        style={{ "--stay-cols": STAYS.map((s) => (EXTRA[s.id].badge ? "minmax(0,1.5fr)" : "minmax(0,1fr)")).join(" ") }}>
        {STAYS.map((s) => {
          const x = EXTRA[s.id];
          const facts = [
            `Up to ${s.guests_max} guests`,
            s.id === "3bhk" ? `${s.bedrooms} bedrooms, ${s.beds} beds, ${s.bathrooms} bathrooms` : `${s.beds} ${s.beds === 1 ? "bed" : "beds"}, ${s.bathroom.toLowerCase()}`,
            `Check-in ${s.check_in}`,
            `Check-out ${s.check_out}`,
          ];
          return (
            <li key={s.id} className={`flex flex-col overflow-hidden rounded-3xl border bg-teak ${x.badge ? "border-marigold/60" : "border-cream/10"}`}>
              <div className="relative">
                <Picture id={x.photo} cover sizes="(min-width: 768px) 43vw, 100vw" className="aspect-[16/10] w-full md:aspect-auto md:h-64" />
                {x.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-marigold px-3 py-1 text-xs font-semibold uppercase tracking-wider text-night">{x.badge}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-3xl text-cream">{s.site_name}</h3>
                <p className="mt-1 text-cream/80">{x.suits}</p>
                <p className="mt-3 flex items-center gap-1.5 text-sm text-cream/90">
                  <StarIcon className="h-4 w-4 text-marigold" />
                  {ratingText(s.rating)} · {s.reviews} reviews{s.guest_favourite ? " · Guest favourite" : ""}
                </p>
                <ul className="mt-4 space-y-1.5 text-[15px] text-cream/85">
                  {facts.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <TrackLink href={s.url} event="airbnb_click" detail={{ stay: s.id, from: "stay-card" }}
                  className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-marigold px-6 text-[15px] font-semibold text-night">
                  See dates on Airbnb <ArrowUpRight className="h-4 w-4" />
                </TrackLink>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
