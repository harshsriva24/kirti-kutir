/**
 * layout.js - the frame around every page: fonts, the page title and description that search
 * engines and link previews show, and the parts that are always there (the opening animation,
 * the logo, the booking bar, smooth scrolling and the faint film grain).
 */
import { DM_Sans, Fraunces, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import BookingBar from "@/components/BookingBar";
import { FLAGSHIP, HOST, LOCAL, MAP_LINK, STAYS, STAY_CHOICES, WHATSAPP_URL, distance, ratingText } from "@/lib/site";

/*
  Fonts. next/font downloads them once, while the site is being built, and serves them from
  the site itself: visitors' browsers never contact Google, which is faster and more private.
    Fraunces              soft rounded serif for headings (matches the logo)
    DM Sans               clean, warm text face for everything else
    Tiro Devanagari Hindi for the few Hindi words, such as नमस्ते
*/
const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT"], variable: "--font-fraunces", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-tiro", display: "swap", preload: false });

/* The site's own address is set when it goes live (see README). Until then, the local preview. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4180";
const station = distance("Banaras Railway Station (BSBS)");
const assi = distance("Assi Ghat");

export const metadata = {
  metadataBase: new URL(new URL(SITE_URL).origin),
  // Google shows about 60 characters of the title and about 155 of the description, and cuts the
  // rest off mid-sentence. Both are kept inside those limits so the whole thing is readable in
  // the search result, with the words people actually search for (Varanasi, homestay, the
  // station) near the front.
  title: `Kirti Kutir · Varanasi homestay, ${station.minutes} min from Banaras Station`,
  description:
    `A family-run homestay ${station.minutes} minutes by road from Banaras Station. ` +
    `The whole 3BHK for up to ${FLAGSHIP.guests_max} guests, or one quiet room. ` +
    `Guest favourite on Airbnb, rated ${ratingText(FLAGSHIP.rating)}.`,
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    title: "Kirti Kutir, Varanasi",
    description: `Come home to quiet. A 3-bedroom homestay, ${station.minutes} minutes from Banaras Station. Rated ${ratingText(FLAGSHIP.rating)} on Airbnb.`,
    type: "website",
    locale: "en_IN",
    siteName: "Kirti Kutir",
  },
};

export const viewport = {
  themeColor: "#14100C",
  colorScheme: "dark",
};

/*
  Structured data: a short machine-readable description of the homestay that search engines
  (and AI assistants) read. Every value comes from the Airbnb facts file.
*/
function lodgingData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Kirti Kutir",
    description: metadata.description,
    url: SITE_URL,
    telephone: LOCAL.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Indranagar, Chitaipur",
      addressLocality: "Varanasi",
      addressRegion: "Uttar Pradesh",
      postalCode: "221005",
      addressCountry: "IN",
    },
    numberOfRooms: FLAGSHIP.bedrooms,
    checkinTime: "13:00",
    checkoutTime: "10:00",
    petsAllowed: false,
    smokingAllowed: false,
    image: SITE_URL + "/opengraph-image.jpg",
    hasMap: MAP_LINK,
    priceRange: "₹₹",
    // the handful of things guests choose a stay on, in the form search engines expect
    amenityFeature: [
      "Free wifi", "Air conditioning in every bedroom", "Kitchen", "Free parking on premises",
      "Washing machine", "Dedicated workspace", "Hot water", "Power backup",
    ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    // the three ways to stay, each its own Airbnb listing
    containsPlace: STAYS.map((s) => ({
      "@type": "Accommodation",
      name: s.site_name,
      url: s.url,
      occupancy: { "@type": "QuantitativeValue", maxValue: s.guests_max, unitText: "guests" },
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: FLAGSHIP.rating,
      reviewCount: FLAGSHIP.reviews,
      bestRating: 5,
    },
    sameAs: [...STAYS.map((s) => s.url), LOCAL.instagram, LOCAL.linkedin],
    founder: { "@type": "Person", name: HOST.name },
  };
  // written into the page as text; "<" is escaped so the text can never be read as HTML
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/*
  Decides, before anything is drawn, whether to play the opening animation: not again in the
  same visit, and not for people whose device asks for less motion.
*/
const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('kk-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-intro','skip');d.setAttribute('data-intro-done','')}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${dmSans.variable} ${tiro.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: lodgingData() }} />
      </head>
      <body className="antialiased">
        {/* with scripts switched off, show the headline straight away (it normally rises in) */}
        <noscript>
          <style>{`.kk-line > span, .kk-fade { transform: none !important; opacity: 1 !important; } .kk-preloader { display: none !important; }`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <Header />
        <BookingBar stays={STAY_CHOICES} whatsappUrl={WHATSAPP_URL} />
        <main id="main">{children}</main>
        <div className="kk-grain" aria-hidden="true" />
      </body>
    </html>
  );
}
