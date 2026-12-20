/**
 * Next.js settings for the Kirti Kutir website.
 *
 * output: "export"   -> `npm run build` produces a plain folder of files (site/out) that any
 *                       free static host can serve. No server is needed, so hosting costs nothing.
 * trailingSlash      -> pages are saved as folder/index.html, which every static host understands.
 * images.unoptimized -> photos are already made small by media-work/pipeline/export_web.py,
 *                       so Next.js does not need to (and cannot, on a static host) resize them.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: "export",
  // Set only when the site lives under a sub-path, such as GitHub Pages (/kirti-kutir).
  basePath: process.env.PAGES_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
