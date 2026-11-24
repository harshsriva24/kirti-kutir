import { LOGO_PATHS, LOGO_VIEWBOX } from "./logo-paths";

/**
 * The Kirti Kutir logo, drawn from the traced outline (see media-work/pipeline/logo_web.py).
 * It takes its colour from the surrounding text colour, so `className="text-marigold"` works.
 *
 * draw = true adds pathLength="1" to each letter, which lets the opening animation "trace"
 * the outline from 0 to 100% without knowing each letter's real length.
 */
export default function Logo({ className = "", title = "Kirti Kutir", draw = false, decorative = false }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      <g fill="currentColor" fillRule="evenodd">
        {LOGO_PATHS.map((d, i) => (
          <path key={i} d={d} pathLength={draw ? 1 : undefined} style={draw ? { "--i": i } : undefined} />
        ))}
      </g>
    </svg>
  );
}
