/**
 * sitemap.xml - the list of pages on this site, for search engines. Next.js turns this into
 * /sitemap.xml when the site is built.
 *
 * There is one page today. When the guides are added, each one gets a line here, which is how
 * Google finds a new guide within days instead of waiting to stumble on a link to it.
 */
// the site is exported as plain files, so this is worked out once at build time, not per request
export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4180";

export default function sitemap() {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
  ];
}
