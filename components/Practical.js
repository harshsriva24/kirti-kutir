import Picture from "./Picture";
import { FLAGSHIP, LOCAL, STAYS } from "@/lib/site";

/**
 * Practical - the kitchen and the plain facts, on a light background for easy reading.
 * Everything listed comes from the entire-home Airbnb listing (content/airbnb_specs.json).
 * "2nd floor, no lift" is not on Airbnb; it is kept because it is true and matters to families.
 */
export default function Practical() {
  const a = FLAGSHIP.amenities;
  const groups = [
    ["Kitchen and dining", a["Kitchen and dining"]],
    ["Bathroom", a["Bathroom"]],
    ["Bedrooms and laundry", a["Bedroom and laundry"]],
    ["Heating and cooling", a["Heating and cooling"]],
    ["Internet and entertainment", [...a["Internet and office"], ...a["Entertainment"]]],
    ["Getting in and parking", [...a["Services"], ...a["Parking and facilities"], ...a["Location features"]]],
  ];
  const rules = [...FLAGSHIP.rules.filter((r) => r !== "Commercial photography allowed"), ...FLAGSHIP.additional_rules];

  return (
    <section id="practical" aria-labelledby="practical-title" className="bg-cream text-night">
      <div className="kk-wide px-5 py-24 md:px-12 md:py-32">
        <h2 id="practical-title" className="font-display max-w-3xl text-[clamp(2rem,5.5vw,4rem)] leading-[1.04]">
          Cook your own dinner. Everything you need is already here.
        </h2>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          <Picture id="kitchen-wide" cover sizes="(min-width: 768px) 66vw, 100vw" className="aspect-[4/3] overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 md:aspect-auto" />
          <Picture id="kitchen-stove" cover sizes="(min-width: 768px) 33vw, 50vw" className="aspect-[4/3] overflow-hidden rounded-3xl" />
          <Picture id="kitchen-tall" cover sizes="(min-width: 768px) 33vw, 50vw" className="aspect-[4/3] overflow-hidden rounded-3xl" />
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)]">
          {groups.map(([title, items]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-night/60">{title}</h3>
              <ul className="mt-3 space-y-2">
                {items.map((i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-snug">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-deep" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* said plainly, so nobody is surprised on arrival */}
        <div className="mt-16 grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="rounded-3xl bg-night p-6 text-cream">
            <h3 className="font-display text-2xl text-marigold">Before you book</h3>
            <ul className="mt-4 space-y-2 text-[15px] text-cream/90">
              <li>{LOCAL.floor}</li>
              <li>Up to {FLAGSHIP.guests_max} guests in the whole home.</li>
              {STAYS.map((s) => (
                <li key={s.id}>{s.site_name}: check-in {s.check_in}, check-out {s.check_out}.</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-night p-6 text-cream">
            <h3 className="font-display text-2xl text-marigold">House rules</h3>
            <ul className="mt-4 space-y-2 text-[15px] text-cream/90">
              {rules.map((r) => <li key={r}>{r}.</li>)}
              <li>Quiet hours {FLAGSHIP.quiet_hours}.</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-night p-6 text-cream">
            <h3 className="font-display text-2xl text-marigold">Safety, as listed on Airbnb</h3>
            <ul className="mt-4 space-y-2 text-[15px] text-cream/90">
              {a["Home safety"].map((s) => <li key={s}>{s}.</li>)}
              <li>Not listed: {FLAGSHIP.not_included.map((x) => x.toLowerCase()).join(", ")}.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
