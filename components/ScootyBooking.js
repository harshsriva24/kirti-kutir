"use client";

import { useState } from "react";
import { RATES, UPI_ID, UPI_NAME } from "@/content/rides";
import { rupees } from "@/lib/trip";

/* The Google Apps Script web address (scripts/scooty-sheet.gs). Until it is set, the form
   takes no bookings and sends nothing. */
const ENDPOINT = process.env.NEXT_PUBLIC_SCOOTY_ENDPOINT || "";
const field = "mt-1 block min-h-12 w-full rounded-2xl border border-cream/25 bg-night px-4 text-cream [color-scheme:dark]";

export default function ScootyBooking() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [from, setFrom] = useState("");
  const [vehicle, setVehicle] = useState("Scooty");
  const [to, setTo] = useState("");
  const [pay, setPay] = useState("On delivery");
  const [due, setDue] = useState(null); // set once a UPI booking is accepted
  const days = from && to && to >= from ? (Date.parse(to) - Date.parse(from)) / 86400000 + 1 : 0;
  const total = days * RATES[vehicle];
  const upiLink = due && `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&am=${due.amount}&cu=INR&tn=${encodeURIComponent(due.id)}`;
  const now = new Date();
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ENDPOINT) return setStatus("Online booking opens soon. Nothing has been sent.");
    setBusy(true);
    setDue(null);
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error);
      if (pay === "UPI" && UPI_ID) setDue({ id: out.id, amount: total });
      form.reset();
      setFrom("");
      setTo("");
      setPay("On delivery");
      setVehicle("Scooty");
      setStatus(`Request ${out.id} received. Our partner will call you to arrange it.`);
    } catch {
      setStatus("That did not go through. Please message us on WhatsApp.");
    }
    setBusy(false);
  }

  return (
    <section id="scooty" aria-labelledby="scooty-title" className="kk-screen-min flex flex-col justify-center bg-teak kk-wide px-5 py-20 md:px-12">
      <h2 id="scooty-title" className="font-display max-w-3xl text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] text-cream">
        Book a scooty or a car.
      </h2>
      <p className="mt-4 max-w-xl text-cream/80">A local partner calls you, confirms the rate and brings it to your door. For a scooty, keep your driving licence ready. A car comes with a driver.</p>
      <form onSubmit={submit} className="mt-10 grid w-full gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        <div className="grid gap-4 sm:grid-cols-2">
        <fieldset className="flex gap-2 sm:col-span-2">
          <legend className="sr-only">What would you like to book?</legend>
          {Object.keys(RATES).map((v) => (
            <label key={v} className={`flex min-h-12 cursor-pointer items-center rounded-full border px-6 text-sm font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 ${vehicle === v ? "border-marigold bg-marigold text-night" : "border-cream/25 text-cream"}`}>
              <input type="radio" name="vehicle" value={v} checked={vehicle === v} onChange={() => setVehicle(v)} className="sr-only" />
              {v} · {rupees(RATES[v])}/day
            </label>
          ))}
        </fieldset>
        <label className="text-sm text-cream/80">Your name<input name="name" required maxLength={60} autoComplete="name" className={field} /></label>
        <label className="text-sm text-cream/80">Mobile number<input name="phone" type="tel" required pattern="[+]?[0-9 ]{10,15}" autoComplete="tel" className={field} /></label>
        <label className="text-sm text-cream/80">From<input name="from" type="date" required min={today} onChange={(e) => setFrom(e.target.value)} className={field} /></label>
        <label className="text-sm text-cream/80">To<input name="to" type="date" required min={from || today} onChange={(e) => setTo(e.target.value)} className={field} /></label>
        <label className="text-sm text-cream/80 sm:col-span-2">{vehicle === "Scooty" ? "Deliver to" : "Pick me up from"}<input name="place" required maxLength={160} placeholder="Kirti Kutir, or your address" className={field} /></label>
        {vehicle === "Scooty" && (
          <label className="text-sm text-cream/80 sm:col-span-2">Driving licence number
            <input name="licence" required pattern="[A-Za-z]{2}[0-9A-Za-z \-]{8,18}" title="As printed on your licence, starting with the two state letters" autoComplete="off" className={`${field} uppercase`} />
          </label>
        )}
        </div>
        <div className="grid gap-4">
        <div className="rounded-3xl border border-marigold/40 bg-night p-5" aria-live="polite">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm text-cream/80">{days ? `${rupees(RATES[vehicle])} × ${days} ${days === 1 ? "day" : "days"}` : "Pick your dates to see the total"}</span>
            <span data-testid="ride-total" className="font-display text-4xl text-marigold">{days ? rupees(total) : "—"}</span>
          </div>
          <fieldset className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream">
            <legend className="sr-only">How would you like to pay?</legend>
            {["On delivery", "UPI"].map((p) => (
              <label key={p} className={`flex min-h-10 items-center gap-2 ${p === "UPI" && !UPI_ID ? "opacity-50" : ""}`}>
                <input type="radio" name="pay" value={p} checked={pay === p} disabled={p === "UPI" && !UPI_ID} onChange={() => setPay(p)} className="h-5 w-5 accent-[#f6b51e]" />
                {p === "UPI" ? (UPI_ID ? "Pay now by UPI" : "UPI payment (opens soon)") : "Pay on delivery"}
              </label>
            ))}
          </fieldset>
          <p className="mt-2 text-xs text-dim">Estimated total. The partner confirms the rate and any deposit when they call.</p>
        </div>
        <label className="flex items-start gap-3 text-sm text-cream/80">
          <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-5 w-5 accent-[#f6b51e]" />
          Share my name, number and licence number (for a scooty) with the rental partner for this booking.
        </label>
        <button type="submit" disabled={busy} className="min-h-12 rounded-full bg-marigold px-6 font-semibold text-night disabled:opacity-50">
          {busy ? "Sending…" : vehicle === "Scooty" ? "Request a scooty" : "Request a car"}
        </button>
        <p role="status" className="text-marigold">{status}</p>
        {due && (
          <div className="sm:col-span-2">
            <a href={upiLink} className="flex min-h-12 items-center justify-center rounded-full bg-marigold px-6 font-semibold text-night">Pay {rupees(due.amount)} by UPI</a>
            <p className="mt-2 text-sm text-cream/80">On a computer, pay {UPI_ID} from your phone and write {due.id} in the note.</p>
          </div>
        )}
        </div>
      </form>
    </section>
  );
}
