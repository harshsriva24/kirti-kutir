# Kirti Kutir website

A one-page site for Kirti Kutir, a family-run homestay in Indranagar, Chitaipur, Varanasi.
It shows what an evening in the flat feels like, then sends the visitor to Airbnb or WhatsApp.

## Run it on your Mac

```bash
cd "~/Desktop/Kirti Kutir/site"
npm run dev
```

Then open http://localhost:4180. Changes to the files show up in the browser straight away.

## Make the version that goes online

```bash
npm run build
```

This creates the folder `out/`. That folder is the whole website: plain files, no server needed.
To look at it exactly as visitors will: `npm run preview`, then open http://localhost:4190.

## Put it online (free)

Any static host works. Two free options:

- **Netlify**: sign up, open "Add new site", "Deploy manually", and drag the `out` folder in.
- **Cloudflare Pages**: sign up, "Create a project", "Direct upload", upload the `out` folder.

Both give a free address like `kirti-kutir.netlify.app`. A proper address like `kirtikutir.in`
costs money (roughly ₹700 to ₹1,200 a year, depending on the registrar).

After it is live, set the real address so link previews and search results point to it:
`NEXT_PUBLIC_SITE_URL=https://your-address npm run build`, then upload `out` again.

## Where things are

| To change | Edit |
|---|---|
| Guests, check-in times, amenities, house rules, ratings | `content/airbnb_specs.json` (copied from the live Airbnb listings; keep it in step with them) |
| Words and headings | `content/copy.js`, and the section files in `components/` |
| Reviews | `content/reviews.js` (word for word from Airbnb) |
| Walkthrough stops and the glowing dots | `content/tour.js` |
| Floor plan | `../media-work/pipeline/floorplan.py`, then run its `export_json` |
| Phone numbers, WhatsApp, distances | `content/airbnb_specs.json`, section `not_from_airbnb` |
| Photos and clips | `../media-work/pipeline/shortlist.py` and `clips.py`, then `run_photos.py`, `video.py`, `export_web.py` |

## Page, top to bottom

1. Opening: the logo is traced and a lamp switches on (plays once per visit, skippable).
2. Hero: drone film at dusk, the headline, the booking buttons.
3. Arrival: scroll to fly from the rooftops to Harsh on the balcony, then "Namaste. I'm Harsh."
4. Walkthrough: nine stops, glowing dots on real objects, a floor plan, Day/Night in two rooms.
5. The three rooms.
6. An evening at Kirti Kutir.
7. Kitchen and the practical details (from the Airbnb listing).
8. Reviews.
9. Where we are, with honest driving times and a map that loads only when tapped.
10. Choose your stay (entire 3BHK, 2BHK, 1BHK), each linking to its Airbnb listing.
11. "The light's on. Come over."

A booking bar is always on screen: along the bottom on phones, top right on computers.

## Checked on 29 September 2026

- 14 screen sizes, from a 280 px folding phone to a 3440 px ultrawide: no sideways scrolling,
  no script errors, every button at least 40 px.
- Lighthouse, phone: performance 91, accessibility 100, best practices 100, SEO 100.
  Computer: 99, 100, 100, 100.
- The arrival scroll runs at 60 frames a second on phone and computer.
- Walkthrough: Next/Back, arrow keys, swipes, the floor plan and the dots all tested.

## Not switched on yet

Click counting (`lib/track.js`). A free, cookie-free counter such as GoatCounter or Cloudflare
Web Analytics can be connected there when the site is live.
