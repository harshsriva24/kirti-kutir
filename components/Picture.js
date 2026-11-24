import { photo } from "@/lib/site";

/**
 * Picture - shows one of the site's photos at the right size for each screen.
 *
 * It offers the browser two modern formats (AVIF, then WebP) at up to three widths, and the
 * browser downloads only the one it needs. A blurred 24-pixel version is painted underneath,
 * so the space never flashes empty while the photo arrives. Photos further down the page
 * load only when the visitor gets close to them ("lazy" loading).
 *
 *   id      the photo's name in content/media.json (see media-work/pipeline/shortlist.py)
 *   sizes   how wide the photo is on screen, e.g. "100vw" (full width) or "50vw"
 *   cover   true = fill the box and crop the edges (the crop keeps the photo's focus point)
 */
export default function Picture({ id, sizes = "100vw", className = "", imgClassName = "", cover = false, priority = false, alt }) {
  const p = photo(id);
  const avif = p.sizes.map((s) => `${s.avif} ${s.w}w`).join(", ");
  const webp = p.sizes.map((s) => `${s.webp} ${s.w}w`).join(", ");
  const fallback = p.sizes[Math.min(1, p.sizes.length - 1)].webp;

  return (
    <picture
      className={`block overflow-hidden ${className}`}
      style={{
        backgroundColor: p.colour,
        backgroundImage: `url(${p.blur})`,
        backgroundSize: "cover",
        backgroundPosition: p.focus,
        aspectRatio: cover ? undefined : String(p.ratio),
      }}
    >
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img
        src={fallback}
        alt={alt ?? p.alt}
        width={p.w}
        height={p.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={`${cover ? "h-full w-full object-cover" : "h-auto w-full"} ${imgClassName}`}
        style={cover ? { objectPosition: p.focus } : undefined}
      />
    </picture>
  );
}

/** The same photo as plain srcset strings, for places that need them directly. */
export function photoSet(id) {
  const p = photo(id);
  return {
    avif: p.sizes.map((s) => `${s.avif} ${s.w}w`).join(", "),
    webp: p.sizes.map((s) => `${s.webp} ${s.w}w`).join(", "),
    fallback: p.sizes[Math.min(1, p.sizes.length - 1)].webp,
    alt: p.alt,
  };
}
