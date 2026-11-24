/**
 * tour.js - the walkthrough, stop by stop.
 *
 * Each stop has:
 *   base     what fills the screen: a photo (id from media.json) or a clip (its first frame is shown,
 *            and it plays while the stop is on screen)
 *   night    optional second photo of the same room with the lamps on (the Day / Night switch)
 *   spots    the glowing dots on real objects: x, y in percent of the photo, a label, and what opens
 *            when tapped (a photo or a clip, and one line of text)
 *   walk     the "walk in with me" clip for this stop
 *   room     which room of the floor plan lights up (see media-work/pipeline/floorplan.py)
 *
 * Words follow the house style; every fact matches the Airbnb listing (content/airbnb_specs.json).
 */
export const TOUR = [
  {
    id: "door",
    name: "Front door",
    room: "entry",
    line: "Self check-in with a smart lock. You let yourself in.",
    base: { clip: "walk-entry" },
    spots: [],
  },
  {
    id: "hall",
    name: "Living hall",
    room: "hall",
    line: "The long room everyone ends up in.",
    base: { photo: "hero-living-hall" },
    walk: "hall-wide",
    spots: [
      { x: 65, y: 9, label: "Chandelier", open: { clip: "hall-chandelier" }, text: "Crystal chandelier over the hall." },
      { x: 91, y: 38, label: "TV wall", open: { clip: "hall-tv-wall" }, text: "TV on a backlit wall, with a sound system." },
      { x: 33, y: 64, label: "Sofas", open: { photo: "evening-reading" }, text: "Two sofas and a sofa bed." },
      { x: 52, y: 71, label: "Coffee table", open: { photo: "evening-photo-book" }, text: "Where the evening's books and phones end up." },
    ],
  },
  {
    id: "dining",
    name: "Dining corner and mandir",
    room: "hall",
    line: "A round glass table for meals, and Ganesh ji watching over it.",
    base: { photo: "hall-dining-mandir" },
    walk: "dining-mandir",
    spots: [
      { x: 68, y: 37, label: "Mandir", open: { clip: "mandir-close" }, text: "The mandir, lit from inside." },
      { x: 58, y: 58, label: "Dining table", open: { photo: "hall-chandelier" }, text: "Dining table, under the chandelier." },
    ],
  },
  {
    id: "kitchen",
    name: "Kitchen",
    room: "kitchen",
    line: "Cook your own meals. The basics are already here.",
    base: { photo: "kitchen-wide" },
    walk: "walk-to-kitchen",
    spots: [
      { x: 42, y: 61, label: "Cooking basics", open: { clip: "kitchen-stove" }, text: "Pots and pans, oil, salt and pepper, a kettle and a microwave." },
      { x: 90, y: 45, label: "Fridge", open: { photo: "kitchen-tall" }, text: "Fridge and freezer, crockery and cutlery." },
      { x: 37, y: 30, label: "Cooker", open: { photo: "kitchen-stove" }, text: "Gas cooker under the chimney." },
    ],
  },
  {
    id: "lamp",
    name: "The Lamp Room",
    room: "lamp",
    line: "Named for the stained-glass lamp by the bed. The front balcony opens off this room.",
    base: { photo: "lamp-room-day" },
    night: { photo: "hero-lamp-room" },
    walk: "walk-to-lamp",
    spots: [
      { x: 53, y: 22, label: "AC", open: { clip: "lamp-day" }, text: "Split AC and a ceiling fan.", when: "day" },
      { x: 30, y: 45, label: "Wardrobe", open: { photo: "lamp-room-tall" }, text: "Wardrobe with hangers.", when: "day" },
      { x: 22, y: 62, label: "Bedside lamp", open: { photo: "lamp-stained-glass" }, text: "The stained-glass lamp.", when: "night" },
      { x: 21, y: 30, label: "Wall lamps", open: { photo: "lamp-wall-light" }, text: "Wall lamps that light up and down.", when: "night" },
      { x: 12, y: 74, label: "Desk", open: { photo: "evening-desk" }, text: "A desk for work.", when: "night" },
    ],
  },
  {
    id: "midnight",
    name: "The Midnight Room",
    room: "midnight",
    line: "Black walls, thin gold lines, and the only bedroom with its own bathroom.",
    base: { photo: "hero-midnight-room" },
    walk: "walk-to-midnight",
    spots: [
      { x: 80, y: 32, label: "Wall lamp", open: { clip: "midnight-lamp" }, text: "One lamp, a lot of mood." },
      { x: 42, y: 76, label: "Bed", open: { clip: "midnight-bed" }, text: "Fresh cotton linen, extra pillows and blankets." },
      { x: 35, y: 55, label: "Door", open: { photo: "midnight-door" }, text: "Opens onto the living hall." },
      { x: 12, y: 45, label: "Own bathroom", open: { photo: "bath-attached" }, text: "The attached bathroom: shower and hot water." },
    ],
  },
  {
    id: "balcony",
    name: "Balcony",
    room: "balcony",
    line: "The utility balcony, between the Midnight Room and the Teal Room.",
    base: { photo: "balcony-washing-machine" },
    walk: "walk-to-balcony",
    spots: [
      { x: 64, y: 72, label: "Washer", open: { photo: "balcony-washing-machine" }, text: "Free washer in the flat, and a drying rack." },
    ],
  },
  {
    id: "teal",
    name: "The Teal Room",
    room: "teal",
    line: "Deep teal walls with gold motifs. The door at the far end opens to the balcony.",
    base: { photo: "teal-bed-day" },
    night: { photo: "hero-teal-room" },
    walk: "walk-balcony-to-teal",
    spots: [
      { x: 61, y: 47, label: "Wall lamp", open: { photo: "teal-wall-lamp" }, text: "Wall lamps on the teal wall.", when: "day" },
      { x: 60, y: 80, label: "Bed", open: { clip: "teal-day" }, text: "The Teal Room by day.", when: "day" },
      { x: 18, y: 28, label: "Wall lamps", open: { photo: "teal-wall-lamp" }, text: "Light thrown up and down the wallpaper.", when: "night" },
      { x: 21, y: 57, label: "Bedside", open: { photo: "teal-bedside" }, text: "Bedside table and clock.", when: "night" },
      { x: 70, y: 40, label: "Balcony door", open: { clip: "teal-night" }, text: "The Teal Room at night.", when: "night" },
    ],
  },
  {
    id: "bath",
    name: "Bathroom",
    room: "bath-common",
    line: "Two bathrooms: this one opens off the hall, the other belongs to the Midnight Room.",
    base: { photo: "bath-common" },
    walk: "bath-shower-geyser",
    spots: [
      { x: 22, y: 30, label: "Hot water", open: { photo: "bath-common-shower" }, text: "Geyser and shower: hot water." },
      { x: 45, y: 80, label: "Basin", open: { photo: "bath-common" }, text: "Towels, soap, shampoo and toilet paper." },
      { x: 70, y: 66, label: "Other bathroom", open: { photo: "bath-attached-wc" }, text: "The Midnight Room's own bathroom." },
    ],
  },
];
