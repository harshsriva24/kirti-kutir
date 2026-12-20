/**
 * The top bar: a solid dark-brown strip across the top of the screen with the logo on the left.
 * The page scrolls underneath it, so the logo always sits on the same calm background and never
 * mixes with the photos. Tapping the logo returns to the top of the page.
 *
 * Its height is set once, in app/globals.css (--bar): 56px on phones, 68px on larger screens,
 * 52px on short screens such as a phone held sideways. The sections that stay still while you
 * scroll (the arrival, the walkthrough, the evening story) start just below it.
 *
 * On larger screens the booking buttons sit on the right of this bar (see BookingBar.js).
 * The logo is loaded as a small image file (public/logo.svg), which keeps the page light.
 * The background music button (SoundToggle.js) sits at the right on phones, next to the logo on larger screens.
 */
import SoundToggle from "./SoundToggle";

export default function Header() {
  return (
    <header className="kk-topbar">
      <div className="flex h-full items-center px-4 md:px-6">
        <a href="#top" className="flex h-full items-center" aria-label="Kirti Kutir, back to the top">
          <img src="/logo.svg" alt="" width={55} height={36} className="kk-topbar-logo w-auto" />
        </a>
        <SoundToggle />
        <a href="#plan" className="ml-3 flex h-10 items-center whitespace-nowrap rounded-full border border-marigold px-4 text-sm font-semibold text-marigold hover:bg-marigold hover:text-night">
          Plan your trip
        </a>
      </div>
    </header>
  );
}
