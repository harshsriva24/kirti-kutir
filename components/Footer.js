import { ArrowUpRight, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./icons";
import { COPY } from "@/content/copy";
import { LOCAL, SPECS, STAYS, WHATSAPP_URL, telHref } from "@/lib/site";

const SOCIALS = [
  { name: "Instagram", href: LOCAL.instagram, Icon: InstagramIcon },
  { name: "LinkedIn", href: LOCAL.linkedin, Icon: LinkedInIcon },
];

const PILL = "inline-flex h-11 items-center gap-2 rounded-full border border-cream/20 px-4 text-sm text-cream/90 transition-colors hover:border-marigold hover:text-marigold";

/**
 * Footer, in two halves. Left: who we are and where (logo, a line about us, the address, and our
 * Instagram and LinkedIn). Right: what to do next (book one of the three stays, or talk to Harsh).
 * The small print closes it.
 */
export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-night kk-wide px-5 pb-32 pt-16 md:px-12 md:pb-14">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-20">
          <div>
            <img src="/logo.svg" alt="Kirti Kutir" width={98} height={64} loading="lazy" className="h-16 w-auto" />
            <p className="font-display mt-6 max-w-lg text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] text-cream">{COPY.footer.line}</p>
            <p className="mt-4 max-w-md text-sm text-dim">{LOCAL.address_area}. 2nd floor. The building has no lift.</p>

            <h2 className="font-display mt-10 text-xl text-cream">Follow along</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {SOCIALS.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Kirti Kutir on ${name}`} className={PILL}>
                    <Icon className="h-[18px] w-[18px]" /> {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl text-cream">Book on Airbnb</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {STAYS.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={PILL}>
                    {s.site_name} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-cream/10 pt-10">
              <h2 className="font-display text-xl text-cream">Talk to Harsh directly</h2>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-cream/90">
                {LOCAL.phones.map((p) => (
                  <li key={p}>
                    <a href={telHref(p)} className="inline-flex min-h-11 items-center hover:text-marigold">
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${PILL} mt-3`}>
                <WhatsAppIcon className="h-[18px] w-[18px] text-whatsapp" /> WhatsApp Harsh
              </a>
            </div>
          </div>
        </div>

        <p className="mt-14 border-t border-cream/10 pt-6 text-xs text-cream/60">
          © {new Date().getFullYear()} Kirti Kutir, Varanasi. Stay details as listed on Airbnb, checked {new Date(SPECS.checked_on).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.
        </p>
      </div>
    </footer>
  );
}
