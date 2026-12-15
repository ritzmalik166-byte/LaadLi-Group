import type { Metadata, Viewport } from "next";
import { Montserrat, Inter, Noto_Serif_Devanagari } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Gateway from "@/components/Gateway";
import Motion from "@/components/Motion";
import MorPankhCursor from "@/components/MorPankhCursor";
import PageVeil from "@/components/PageVeil";
import EnquiryDialog from "@/components/Enquiry";
import { site } from "@/lib/site";
import "./globals.css";
import "./home.css";
import "./pages.css";

/*
  Typography system
  ─ Montserrat  headings, labels, navigation, buttons
  ─ Inter       body copy and forms
  ─ Noto Serif Devanagari  devotional lines in Hindi
*/
const display = Montserrat({ subsets: ["latin"], style: ["normal", "italic"], weight: ["300", "400", "500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const deva = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600"], variable: "--font-deva", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Laadli Group — Homes in the Sacred Land of Shri Radha Krishna, Vrindavan", template: "%s | Laadli Group" },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: "Laadli Group — Where Dreams Come Home",
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Shri Krishna playing the flute beside Shri Radha beneath a flowering tree — devotional artwork" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0a1424", width: "device-width", initialScale: 1 };

/*
  Runs before first paint.
  - Adds `js` so motion styles apply only when scripts run.
  - Decides whether the opening gateway is shown: on a visitor's first
    arrival, and again after a week away (localStorage), or whenever the URL
    carries ?gateway. It is never shown when scripts are off. If the app has
    not hydrated within 9 s the gateway is lifted so nobody is ever stuck.
*/
const boot = `(function(){var d=document.documentElement;d.classList.add('js');var rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}if(rm)d.classList.add('motion-off');try{var k='laadli-entered',t=+localStorage.getItem(k)||0,force=/[?&]gateway\\b/.test(location.search);if(force||Date.now()-t>6048e5){d.classList.add('is-gate');setTimeout(function(){if(!window.__gateReady)d.classList.remove('is-gate')},9000)}}catch(e){}setTimeout(function(){if(!window.__motion)d.classList.add('motion-off')},6000)})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  legalName: site.legalName,
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}/icon.png`,
  image: `${site.url}/og.jpg`,
  telephone: "+917037030598",
  email: site.email.info,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Omaxe Eternity, Omaxe–Chandrodaya Temple Road",
    addressLocality: "Vrindavan",
    addressRegion: "Uttar Pradesh",
    postalCode: "281121",
    addressCountry: "IN",
  },
  openingHours: "Mo-Sa 10:00-19:00",
  sameAs: Object.values(site.social),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${deva.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Gateway />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <EnquiryDialog />
        <PageVeil />
        <MorPankhCursor />
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
