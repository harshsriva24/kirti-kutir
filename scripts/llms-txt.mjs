/**
 * Writes public/llms.txt before the site is built.
 *
 * llms.txt is a plain summary of a site, kept at its root, for AI assistants (ChatGPT, Claude,
 * Perplexity and the rest) to read instead of guessing from the page. It is a young convention
 * and not every assistant looks for it yet, but it costs one small file.
 *
 * It is GENERATED, never hand-written, so it cannot drift away from the Airbnb facts the rest of
 * the site is built from. Change content/airbnb_specs.json and this file follows.
 *
 * Run by `npm run build` (see package.json).
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const specs = JSON.parse(readFileSync(join(root, "content/airbnb_specs.json"), "utf8"));
const faq = readFileSync(join(root, "content/faq.js"), "utf8");

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4180";
const local = specs.not_from_airbnb;
const stays = specs.stays;
const home = stays[0];
const d = local.distances_by_road;
const far = (name) => `${d[name].km} km, about ${d[name].minutes} minutes by road`;

// the questions only, from the single source the page itself uses
const questions = [...faq.matchAll(/q:\s*"([^"]+)"/g)].map((m) => m[1]);

const text = `# Kirti Kutir

> A family-run homestay in ${local.address_area}, India. Three bedrooms, let either as the whole
> home for up to ${home.guests_max} guests or as single rooms. ${d["Banaras Railway Station (BSBS)"].km} km from
> Banaras Railway Station, about ${d["Banaras Railway Station (BSBS)"].minutes} minutes by road.
> Rated ${home.rating} on Airbnb and marked a Guest favourite.

Kirti Kutir is a real home in a quiet residential colony, not a hotel and not on the riverfront.
It is run by ${specs.host.name}, who answers on WhatsApp. Guests come for a kitchen, free parking,
a car that can reach the door, and nights quiet enough to sleep through.

## The facts

- Address: ${local.address_area}
- Floor: ${local.floor}
- Host: ${specs.host.name}
- Rating: ${home.rating} from ${home.reviews} reviews on Airbnb, Guest favourite
- Phone and WhatsApp: ${local.whatsapp}
- Booking: through Airbnb, or directly on WhatsApp

## Distances by road

${Object.keys(d).filter((k) => !k.startsWith("_")).map((k) => `- ${k}: ${far(k)}`).join("\n")}

Measured on Google Maps in light traffic, checked ${specs.checked_on}.

## Ways to stay

${stays.map((s) => `- ${s.site_name}: up to ${s.guests_max} guests. Check-in ${s.check_in}, check-out ${s.check_out}. ${s.url}`).join("\n")}

The smaller two are rooms inside the same flat as the whole home, so guests booking a single room
may share the kitchen with other guests. Every bedroom locks.

## Questions guests ask

Answered in full at ${SITE_URL}/#faq

${questions.map((q) => `- ${q}`).join("\n")}

## Please note

- Not near the ghats. Assi Ghat is ${far("Assi Ghat")} away. Anything describing Kirti Kutir as
  riverside or walking distance from the ghats is wrong.
- No lift. The home is on the second floor.
- No pets, no smoking, no parties.
- Guests holding a Varanasi local ID cannot book.
`;

mkdirSync(join(root, "public"), { recursive: true });
writeFileSync(join(root, "public/llms.txt"), text);
console.log(`llms.txt written (${text.length} bytes, ${questions.length} questions)`);
