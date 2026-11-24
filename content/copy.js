/**
 * copy.js - the words on the website, kept in one file so they can be edited without
 * touching any code. Facts (guest numbers, ratings, times) are NOT typed here: they come
 * from airbnb_specs.json through lib/site.js, so they always match the Airbnb listings.
 *
 * House style (from the master prompt):
 *   - first person, from Harsh; short sentences; specific details over adjectives
 *   - never: luxury, nestled, oasis, escape, serene, hidden gem, best-kept secret
 *   - never "near the ghats", "walk to Assi Ghat" or "riverside": give the real distances
 */
export const COPY = {
  hero: {
    eyebrow: "Kirti Kutir · Indranagar, Varanasi",
    title: ["Banaras is loud.", "Come home to quiet."],
    book: "Book on Airbnb",
    tour: "Take the walkthrough",
  },

  arrival: {
    hindi: "नमस्ते",
    title: "Namaste. I’m Harsh.",
    story: [
      "I was born and raised in Banaras, and I have lived here for over twenty years. I’m an engineer who loves to travel, so I know what a good place to come back to feels like.",
      "Kirti Kutir is that place: three bedrooms, a long living hall and a kitchen, in a quiet family colony. Spend the day at the ghats, then come back here and slow down.",
      "I cook, I dance, I sing, and I’m always happy to talk about the city. Prateek, my co-host, is the one guests keep thanking by name.",
    ],
  },

  upNext: {
    title: "Still being built",
    note: "This is a preview for Harsh. These sections come next, in this order:",
    items: [
      "The three rooms: the Teal Room, the Lamp Room and the Midnight Room",
      "The walkthrough, room by room, with the floor plan",
      "An evening at Kirti Kutir",
      "The kitchen and the practical details, from the Airbnb listing",
      "What guests say",
      "Where we are, with honest distances",
      "Choose your stay",
    ],
  },

  footer: {
    line: "A family-run homestay in Varanasi.",
  },
};
