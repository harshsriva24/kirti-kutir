import Picture from "./Picture";
import LoopVideo from "./LoopVideo";
import BookButton from "./BookButton";
import { FLAGSHIP, clipView } from "@/lib/site";

/**
 * Rooms - three rooms, three moods. One screen per room: the finished photo, the name, a few
 * lines, then close-ups and one clip. Only facts from the Airbnb listing are used (content/
 * airbnb_specs.json); the bed sizes per room are not stated because the listing does not say
 * which bedroom is which.
 */
const ROOMS = [
  {
    id: "teal", name: "The Teal Room", hero: "hero-teal-room", hindi: "मोरपंखी",
    lines: [
      "Deep teal wallpaper with gold motifs, and two wall lamps that throw light up and down it.",
      "The door at the far end opens onto the balcony.",
    ],
    photos: ["teal-doorway", "teal-wall-lamp", "teal-bedside", "teal-room-wide"],
    clip: "teal-night",
  },
  {
    id: "lamp", name: "The Lamp Room", hero: "hero-lamp-room", hindi: "दीया",
    lines: [
      "Named for the stained-glass lamp beside the bed. Cream wallpaper, warm mustard walls.",
      "The front balcony opens off this room.",
    ],
    photos: ["lamp-stained-glass", "lamp-wall-light", "lamp-room-day", "evening-desk"],
    clip: "lamp-night",
  },
  {
    id: "midnight", name: "The Midnight Room", hero: "hero-midnight-room", hindi: "रात",
    lines: [
      "Black wallpaper with thin gold lines, and a single lamp for the mood.",
      "The only bedroom with its own bathroom.",
    ],
    photos: ["midnight-door", "midnight-wide", "midnight-bed", "bath-attached"],
    clip: "midnight-lamp",
  },
];

const IN_EVERY_ROOM = ["AC", "Ceiling fan", "Wardrobe", "Workspace", "Room-darkening blinds", "Cotton linen"];

export default function Rooms() {
  return (
    <section id="rooms" aria-labelledby="rooms-title" className="bg-night">
      <div className="kk-wide px-5 pb-10 pt-24 md:px-12 md:pt-32">
        <h2 id="rooms-title" className="font-display max-w-3xl text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.02] text-cream">
          Pick the light you want to fall asleep in.
        </h2>
      </div>

      {ROOMS.map((room, i) => {
        const c = clipView(room.clip, `${room.name}, a short clip`);
        return (
          <article key={room.id} id={`room-${room.id}`} aria-labelledby={`room-${room.id}-title`} className="relative">
            {/* the room, full screen */}
            <div className="kk-screen-min relative flex items-end overflow-hidden">
              <Picture id={room.hero} cover sizes="100vw" className="absolute inset-0 h-full w-full" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/35 to-night/10" />
              <div className="relative w-full kk-wide px-5 pb-28 pt-40 md:px-12 md:pb-16">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-marigold">
                  Room {i + 1} of 3 <span lang="hi" className="font-deva ml-2 normal-case tracking-normal text-marigold/80">{room.hindi}</span>
                </p>
                <h3 id={`room-${room.id}-title`} className="font-display mt-2 text-[clamp(2.4rem,7vw,5.5rem)] leading-none text-cream">{room.name}</h3>
                <div className="mt-4 max-w-xl space-y-2 text-[15px] text-cream/85 md:text-lg">
                  {room.lines.map((l) => <p key={l}>{l}</p>)}
                </div>
              </div>
            </div>

            {/* close-ups and a clip */}
            <div className="kk-wide grid grid-cols-2 gap-2 px-2 pb-2 md:grid-cols-12 md:gap-3 md:px-12 md:pb-4">
              <div className="row-span-2 md:col-span-4">
                <LoopVideo sources={c.sources} poster={c.poster} label={c.alt} className="h-full w-full rounded-2xl" />
              </div>
              {room.photos.map((p) => (
                <Picture key={p} id={p} cover sizes="(min-width: 768px) 33vw, 50vw"
                  className="aspect-[4/5] overflow-hidden rounded-2xl md:col-span-4" />
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 kk-wide px-5 pb-20 pt-6 md:px-12">
              <ul className="flex flex-wrap gap-2 text-sm text-cream/80" aria-label="In every bedroom, as listed on Airbnb">
                {IN_EVERY_ROOM.map((a) => (
                  <li key={a} className="rounded-full border border-cream/15 px-3 py-1">{a}</li>
                ))}
              </ul>
              <BookButton href={FLAGSHIP.url} from={`room-${room.id}`}
                className="inline-flex h-12 items-center rounded-full bg-marigold px-6 text-[15px] font-semibold text-night">
                Book this room
              </BookButton>
            </div>
          </article>
        );
      })}
    </section>
  );
}
