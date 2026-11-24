/**
 * site.js - the one place the website gets its facts and media from.
 *
 *   content/airbnb_specs.json  facts copied from the three live Airbnb listings (the owner's
 *                              rule: Airbnb's specifications are the ones the site uses)
 *   content/media.json         the list of web-size photos and clips, written by
 *                              media-work/pipeline/export_web.py
 *
 * Page files import from here instead of typing facts by hand, so a fact is changed once
 * (in the JSON file) and every place on the site follows.
 */
import specs from "@/content/airbnb_specs.json";
import media from "@/content/media.json";

export const SPECS = specs;
export const HOST = specs.host;
export const STAYS = specs.stays;
export const FLAGSHIP = specs.stays.find((s) => s.id === "3bhk");
export const LOCAL = specs.not_from_airbnb;

/** WhatsApp link that opens a chat with a first message already typed */
const waDigits = LOCAL.whatsapp.replace(/\D/g, "");
export const WHATSAPP_URL =
  `https://wa.me/${waDigits}?text=` + encodeURIComponent("Hi Harsh, I saw the Kirti Kutir website");

/** "+91 87658 13711" -> "tel:+918765813711" */
export const telHref = (phone) => "tel:+" + phone.replace(/\D/g, "");

/** Minutes and kilometres by road to a place, from the Google Maps check */
export function distance(place) {
  const d = LOCAL.distances_by_road[place];
  if (!d) throw new Error(`No distance recorded for "${place}"`);
  return d;
}

/** A photo's details (sizes, alt text, blurred placeholder). Stops the build if the name is wrong. */
export function photo(id) {
  const p = media.photos[id];
  if (!p) throw new Error(`No photo called "${id}" in content/media.json`);
  return p;
}

/** A clip's details. Stops the build if the name is wrong. */
export function clip(id) {
  const c = media.clips[id];
  if (!c) throw new Error(`No clip called "${id}" in content/media.json`);
  return c;
}

/**
 * The <source> list for a clip. Bigger versions come first with a screen-width condition,
 * and for each version the smaller of the two file types (WebM or MP4) is offered first,
 * so the browser downloads the lightest file it can play.
 */
export function videoSources(id, wideFrom = 1000) {
  const c = clip(id);
  const files = [...c.files].sort((a, b) => b.w - a.w);
  const out = [];
  files.forEach((f, i) => {
    const media = i < files.length - 1 ? `(min-width: ${wideFrom}px)` : undefined;
    const both = [
      { src: f.webm, type: "video/webm", mb: f.webm_mb },
      { src: f.mp4, type: "video/mp4", mb: f.mp4_mb },
    ].sort((a, b) => a.mb - b.mb);
    both.forEach(({ src, type }) => out.push({ src, type, media }));
  });
  return out;
}

/** Poster stills for a clip in AVIF and WebP at several widths (the browser picks one). */
export function posterSet(id) {
  const p = clip(id).poster;
  return {
    avif: p.map((s) => `${s.avif} ${s.w}w`).join(", "),
    webp: p.map((s) => `${s.webp} ${s.w}w`).join(", "),
    fallback: p[Math.min(1, p.length - 1)].webp,
  };
}

/** A rating written the way Airbnb writes it: 4.93, and 5.0 (not 5 or 5.00) */
export const ratingText = (r) => (Number.isInteger(r) ? r.toFixed(1) : String(r));

/** The few stay details the booking menu needs (kept small, because it is sent to the browser). */
export const STAY_CHOICES = STAYS.map((s) => ({
  id: s.id,
  name: s.site_name,
  url: s.url,
  guests: s.guests_max,
  detail:
    s.id === "3bhk"
      ? `${s.bedrooms} bedrooms · ${s.beds} beds · ${s.bathrooms} bathrooms`
      : `${s.beds} ${s.beds === 1 ? "bed" : "beds"} · ${s.bathroom.toLowerCase()}`,
  rating: ratingText(s.rating),
  reviews: s.reviews,
  favourite: s.guest_favourite,
  checkIn: s.check_in,
}));

/**
 * Everything a component needs to show a photo, as plain data (so it can be handed from the page,
 * which is built ahead of time, to the interactive parts that run in the visitor's browser).
 */
export function photoView(id) {
  const p = photo(id);
  return {
    kind: "photo", id, alt: p.alt, ratio: p.ratio, focus: p.focus, blur: p.blur, colour: p.colour,
    avif: p.sizes.map((s) => `${s.avif} ${s.w}w`).join(", "),
    webp: p.sizes.map((s) => `${s.webp} ${s.w}w`).join(", "),
    fallback: p.sizes[Math.min(1, p.sizes.length - 1)].webp,
  };
}

/** The same for a clip: its sources, a poster still, and its shape. */
export function clipView(id, alt = "") {
  const c = clip(id);
  const posters = c.poster;
  const mid = posters[Math.min(1, posters.length - 1)];
  const top = c.files.reduce((a, b) => (b.w > a.w ? b : a));
  return {
    kind: "clip", id, alt, upright: c.upright, ratio: top.w / top.h,
    sources: videoSources(id),
    poster: mid.webp,
    avif: posters.map((s) => `${s.avif} ${s.w}w`).join(", "),
    webp: posters.map((s) => `${s.webp} ${s.w}w`).join(", "),
    fallback: mid.webp,
  };
}

/** A photo or a clip, whichever the item names: { photo: "id" } or { clip: "id" }. */
export function mediaView(ref, alt = "") {
  return ref.photo ? photoView(ref.photo) : clipView(ref.clip, alt);
}

/**
 * The map. One query string, used by the map card on the page and by the structured data search
 * engines read, so the two can never point at different places.
 */
const MAP_QUERY = encodeURIComponent("Kirti Kutir, Indranagar, Chitaipur, Varanasi");
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
export const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
