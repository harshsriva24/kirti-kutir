"use client";

/** A link to another site (Airbnb, WhatsApp) that also counts the click. Opens in a new tab. */
import { track } from "@/lib/track";

export default function TrackLink({ href, event, detail, className = "", children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={() => track(event, detail)} {...rest}>
      {children}
    </a>
  );
}
