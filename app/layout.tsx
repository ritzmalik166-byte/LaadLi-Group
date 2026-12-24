import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import Gateway from "@/components/Gateway";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import EnquiryDialog from "@/components/Enquiry";
import { site } from "@/lib/site";
import "./globals.css";
import "./home.css";
import "./pages.css";
import "./loader.css";
import "./type.css";


// Match LaadliGroup: Inter for headings (semibold) and body text.
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const deva = localFont({src: "./fonts/noto-serif-devanagari-devanagari-wght-normal.woff2", variable: "--font-deva", display: "swap"});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Laadli Group — Homes in Vrindavan & Khatu Shyam Ji", template: "%s | Laadli Group" },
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

export const viewport: Viewport = { themeColor: "#fff8ee", width: "device-width", initialScale: 1 };

// Keep the HTML visible if scripts fail or the visitor prefers reduced motion.
const boot = `(function(){
  if ((location.pathname === '/' || location.pathname === '/index.html') && location.hash) {
    var previous = {
      '#masterpieces':'#projects', '#verticals':'#projects',
      '#leadership':'/leadership/', '#investors':'/investors/',
      '#news':'/news-media/', '#trending':'#stories', '#radhavan':'/projects/laadli-radhavan/'
    }[location.hash];
    if (previous && previous[0] === '/') {
      location.replace(previous + location.search);
      return;
    }
    if (previous) history.replaceState(history.state, '', previous);
  }
  var root = document.documentElement;
  root.classList.add('js');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('motion-off');
    return;
  }
  if (!location.hash) {
    window.__lotusStart = performance.now();
    root.classList.add('lotus-loading');
    setTimeout(function(){root.classList.remove('lotus-loading')},2400);
  }
  setTimeout(function(){if(!window.__motion)root.classList.add('motion-off')},3500);
})();`;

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
    <html lang="en" className={`${inter.variable} ${deva.variable}`} suppressHydrationWarning>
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
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
