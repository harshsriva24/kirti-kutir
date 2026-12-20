import { TIERS, GUIDE_PER_DAY, EXTRAS, GST } from "@/content/trip";

export const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export const tierFor = (guests) => TIERS.find((t) => guests <= t.max) || TIERS[TIERS.length - 1];

export function extraCost(extra, guests, nights) {
  if (extra.per === "guest") return extra.price * guests;
  if (extra.per === "guestNight") return extra.price * guests * nights;
  return extra.price;
}

export function quote(guests, chosen, nights) {
  const tier = tierFor(guests);
  const lines = [
    { label: `${tier.stayName} stay, ${nights} nights`, amount: tier.stay * nights },
    { label: `Car with driver, ${nights} days`, amount: tier.car * nights },
    { label: `Guide, ${nights} days`, amount: GUIDE_PER_DAY * nights },
    ...EXTRAS.filter((e) => chosen.includes(e.id)).map((e) => ({ label: e.name, amount: extraCost(e, guests, nights) })),
  ];
  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  const gst = subtotal * GST;
  return { lines, subtotal, gst, total: subtotal + gst };
}
