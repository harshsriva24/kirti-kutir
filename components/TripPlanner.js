"use client";

import { useState } from "react";
import { EXTRAS, PLANS, STYLES, MORE_STOPS, MAX_GUESTS } from "@/content/trip";
import { quote, extraCost, rupees } from "@/lib/trip";
import { LOCAL } from "@/lib/site";

const PER = { guest: "per person", group: "per group", guestNight: "per person per day" };
const pill = (on) =>
  `min-h-11 rounded-full border px-5 text-sm font-semibold ${on ? "border-marigold bg-marigold text-night" : "border-cream/25 text-cream"}`;
const planFor = (id) => PLANS.find((p) => p.id === id);
const startDays = (planId, style) => planFor(planId).days[style].map((d) => [...d]);

/** TripPlanner - group size and choices in, itinerary and price out. Sends the plan on WhatsApp. */
export default function TripPlanner() {
  const [guests, setGuests] = useState(2);
  const [style, setStyle] = useState("couple");
  const [planId, setPlanId] = useState("complete");
  const [chosen, setChosen] = useState(() => planFor("complete").extras);
  const [days, setDays] = useState(() => startDays("complete", "couple"));
  const plan = planFor(planId);

  const pickPlan = (id) => { setPlanId(id); setChosen(planFor(id).extras); setDays(startDays(id, style)); };
  const pickStyle = (id) => { setStyle(id); setDays(startDays(planId, id)); };
  const toggle = (id) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const removeStop = (day, stop) => setDays((all) => all.map((d, i) => (i === day ? d.filter((s) => s !== stop) : d)));
  const addStop = (day, stop) => stop && setDays((all) => all.map((d, i) => (i === day && !d.includes(stop) ? [...d, stop] : d)));
  const extrasOn = (day) => EXTRAS.filter((e) => chosen.includes(e.id) && (Math.min(e.day, days.length) === day + 1 || e.day === 0));

  const q = quote(guests, chosen, plan.nights);
  const message = [
    "Hi Harsh, I planned a trip on the Kirti Kutir website.",
    `Plan: ${plan.name}. Guests: ${guests}. Nights: ${plan.nights}.`,
    ...days.map((d, i) => `Day ${i + 1}: ${[...d, ...extrasOn(i).map((e) => e.name)].join(", ")}`),
    plan.priced ? `Price shown: ${rupees(q.total)} including GST.` : "Please send me the price.",
  ].join("\n");
  const link = `https://wa.me/${LOCAL.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <section id="plan" aria-labelledby="plan-title" className="bg-night kk-wide px-5 py-20 md:px-12 md:py-28">
      <h2 id="plan-title" className="font-display max-w-3xl text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] text-cream">
        Plan your Kashi trip.
      </h2>
      <p className="mt-4 max-w-xl text-cream/80">Stay, car, guide and darshan in one trip. Pick a plan, change the days as you like and watch the price.</p>

      <div className="mt-10 grid gap-3 md:grid-cols-3" role="group" aria-label="Choose a plan">
        {PLANS.map((p) => (
          <button key={p.id} type="button" aria-pressed={planId === p.id} onClick={() => pickPlan(p.id)}
            className={`rounded-3xl border p-6 text-left ${planId === p.id ? "border-marigold bg-marigold text-night" : "border-cream/15 bg-teak text-cream"}`}>
            <span className="font-display block text-2xl">{p.name}</span>
            <span className="mt-1 block text-sm font-semibold">{p.length}{p.priced ? ` · from ${rupees(quote(2, p.extras, p.nights).total)} for two` : " · price on request"}</span>
            <span className="mt-2 block text-sm opacity-85">{p.about}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
        <div className="flex items-center gap-4">
          <span className="text-cream/80">Guests</span>
          <button type="button" aria-label="One guest fewer" disabled={guests <= 1} onClick={() => setGuests(guests - 1)} className="h-11 w-11 rounded-full border border-cream/25 text-xl disabled:opacity-30">−</button>
          <output aria-live="polite" className="font-display w-6 text-center text-3xl text-cream">{guests}</output>
          <button type="button" aria-label="One guest more" disabled={guests >= MAX_GUESTS} onClick={() => setGuests(guests + 1)} className="h-11 w-11 rounded-full border border-cream/25 text-xl disabled:opacity-30">+</button>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Who is travelling">
          {STYLES.map((s) => (
            <button key={s.id} type="button" aria-pressed={style === s.id} onClick={() => pickStyle(s.id)} className={pill(style === s.id)}>{s.name}</button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          {days.map((stops, i) => (
            <div key={i} className="rounded-3xl border border-cream/10 bg-teak p-6">
              <h3 className="font-display text-2xl text-cream">Day {i + 1}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {stops.map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => removeStop(i, s)} aria-label={`Remove ${s} from day ${i + 1}`} className="min-h-10 rounded-full bg-cream/10 px-4 text-sm text-cream">{s} ×</button>
                  </li>
                ))}
                {extrasOn(i).map((e) => (
                  <li key={e.id} className="flex min-h-10 items-center rounded-full border border-marigold/70 px-4 text-sm text-marigold">{e.name}</li>
                ))}
              </ul>
              <select aria-label={`Add a stop to day ${i + 1}`} value="" onChange={(ev) => addStop(i, ev.target.value)} className="mt-3 min-h-11 max-w-full rounded-full border border-cream/25 bg-teak px-4 text-sm text-cream">
                <option value="">+ Add a stop</option>
                {MORE_STOPS.filter((s) => !stops.includes(s)).map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          ))}
          <button type="button" onClick={() => setDays(startDays(planId, style))} className="min-h-11 text-sm text-cream/70 underline">Reset to our suggestion</button>
        </div>

        <div className="rounded-3xl border border-marigold/40 bg-teak p-6 lg:sticky lg:top-24 lg:self-start">
          <fieldset>
            <legend className="font-display text-2xl text-cream">Extras</legend>
            {EXTRAS.map((e) => (
              <label key={e.id} className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-cream/10">
                <input type="checkbox" checked={chosen.includes(e.id)} onChange={() => toggle(e.id)} className="h-5 w-5 accent-[#f6b51e]" />
                <span className="flex-1 text-cream">{e.name}<span className="block text-xs text-dim">{rupees(e.price)} {PER[e.per]}</span></span>
                <span className="text-sm text-cream/80">{plan.priced ? rupees(extraCost(e, guests, plan.nights)) : ""}</span>
              </label>
            ))}
          </fieldset>
          {plan.priced ? (
            <>
          <dl className="mt-5 space-y-1.5 text-sm text-cream/85">
            {[...q.lines, { label: "GST 5%", amount: q.gst }].map((l) => (
              <div key={l.label} className="flex justify-between gap-4"><dt>{l.label}</dt><dd>{rupees(l.amount)}</dd></div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-dim">Total for {guests} {guests === 1 ? "guest" : "guests"}</p>
          <p aria-live="polite" data-testid="total" className="font-display text-5xl text-marigold">{rupees(q.total)}</p>
            </>
          ) : (
            <p data-testid="total" className="font-display mt-5 text-3xl text-marigold">Price on WhatsApp</p>
          )}
          <a href={link} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-marigold px-6 font-semibold text-night">Send this plan on WhatsApp</a>
          <p className="mt-3 text-xs text-dim">{plan.priced ? "Indicative price." : "Intercity travel and hotels are quoted for your dates."} We confirm the price and availability before you pay.</p>
        </div>
      </div>
    </section>
  );
}
