import Walkthrough from "./Walkthrough";
import { TOUR } from "@/content/tour";
import { mediaView } from "@/lib/site";
import plan from "@/content/floorplan.json";

/**
 * Tour - prepares the walkthrough's pictures and clips while the site is being built, and hands
 * them to the interactive part (Walkthrough.js) as plain data.
 */
export default function Tour() {
  const stops = TOUR.map((s) => ({
    ...s,
    base: mediaView(s.base, s.name),
    night: s.night ? mediaView(s.night, s.name) : null,
    walk: s.walk ? mediaView({ clip: s.walk }, `Walking into ${s.name}`) : null,
    spots: s.spots.map((p) => ({ ...p, media: mediaView(p.open, p.text) })),
  }));
  return <Walkthrough stops={stops} plan={plan} />;
}
