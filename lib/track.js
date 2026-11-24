/**
 * track.js - counts clicks on the booking and WhatsApp buttons.
 *
 * The prompt asks for a privacy-friendly free counter with no cookie banner. No counter is
 * switched on yet: this function only notes the click in the browser's developer console
 * while the site is being built. When a counter is chosen (for example GoatCounter or
 * Cloudflare Web Analytics, both free), it is connected here, in one place.
 */
export function track(name, detail = {}) {
  try {
    if (process.env.NODE_ENV !== "production") console.debug("[track]", name, detail);
    // e.g. window.goatcounter?.count({ path: `click-${name}`, title: JSON.stringify(detail), event: true });
  } catch {
    /* counting must never break a button */
  }
}
