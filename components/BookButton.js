"use client";

/**
 * BookButton - a "Book on Airbnb" button placed inside the page (for example in the hero).
 *
 * With the page fully loaded, a click opens the menu of three stays (see BookingBar).
 * If the script has not loaded (slow connection), it is still an ordinary link to the
 * flagship listing, so booking always works.
 */
import { track } from "@/lib/track";

export default function BookButton({ href, from, className = "", children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        track("book_button", { from });
        window.dispatchEvent(new CustomEvent("kk:book", { detail: { from } }));
      }}
    >
      {children}
    </a>
  );
}
