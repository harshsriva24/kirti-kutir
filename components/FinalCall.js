import Picture from "./Picture";
import BookButton from "./BookButton";
import TrackLink from "./TrackLink";
import { WhatsAppIcon } from "./icons";
import { FLAGSHIP, WHATSAPP_URL } from "@/lib/site";

/** FinalCall - the living hall at night, the chandelier on, and the two ways to say yes. */
export default function FinalCall() {
  return (
    <section aria-labelledby="final-title" className="kk-screen-min relative flex items-end overflow-hidden">
      <Picture id="hero-living-hall" cover sizes="100vw" className="absolute inset-0 h-full w-full" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/20" />
      <div className="relative w-full kk-wide px-5 pb-28 pt-40 md:px-12 md:pb-20">
        <h2 id="final-title" className="font-display text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.98] text-cream">
          The light’s on.
          <br />
          <span className="kk-flicker text-marigold">Come over.</span>
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <BookButton href={FLAGSHIP.url} from="final" className="inline-flex h-12 items-center rounded-full bg-marigold px-7 text-[15px] font-semibold text-night">
            Book on Airbnb
          </BookButton>
          <TrackLink href={WHATSAPP_URL} event="whatsapp_click" detail={{ from: "final" }}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-cream/35 bg-night/40 px-6 text-[15px] text-cream backdrop-blur">
            <WhatsAppIcon className="h-5 w-5 text-whatsapp" /> WhatsApp Harsh
          </TrackLink>
        </div>
      </div>
    </section>
  );
}
