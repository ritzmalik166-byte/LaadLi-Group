import Link from "next/link";
import { Logo } from "./Header";
import Disclaimer from "./Disclaimer";
import { Instagram, Facebook, LinkedIn, WhatsApp } from "./Icons";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";

export default function Footer() {
  const c = site.offices.corporate;
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Logo />
          <p>Building sanctuaries in the land of Shri Krishna, where contemporary craftsmanship meets timeless devotion. At Laadli Group, every home is crafted with reverence for what Vrindavan means.</p>
          <p className="deva" lang="hi">श्री राधे</p>
          <div className="socials">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Laadli Group on Instagram"><Instagram /></a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Laadli Group on Facebook"><Facebook /></a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Laadli Group on LinkedIn"><LinkedIn /></a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Corporate Office</h3>
          <address>
            {c.lines.map((l) => (<span key={l}>{l}<br /></span>))}
            <a href={c.map} target="_blank" rel="noopener noreferrer" className="footer-map">View on map</a>
          </address>
          <h3>Sales Enquiries</h3>
          <p><a href={site.phone.href}>{site.phone.display}</a><br /><a href={`mailto:${site.email.sales}`}>{site.email.sales}</a></p>
          <h3>Careers</h3>
          <p><a href={`mailto:${site.email.careers}`}>{site.email.careers}</a></p>
        </div>

        <nav className="footer-col" aria-label="Projects">
          <h3>Projects</h3>
          <ul>
            {projects.map((p) => (
              <li key={p.slug}><Link href={`/projects/${p.slug}/`}>{p.name}</Link></li>
            ))}
            <li><Link href="/projects/">All projects</Link></li>
            <li><Link href="/projects/#delivered">Delivered projects</Link></li>
          </ul>
          <h3>Life at Laadli</h3>
          <ul>
            <li><Link href="/life-at-laadli/">Amenities &amp; lifestyle</Link></li>
            <li><Link href="/shri-radha/">Shri Radha Rani Ji</Link></li>
            <li><Link href="/vrindavan/">Vrindavan</Link></li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Company">
          <h3>Company</h3>
          <ul>
            <li><Link href="/about/">Our Story</Link></li>
            <li><Link href="/leadership/">Leadership</Link></li>
            <li><Link href="/directors-message/">Director’s Message</Link></li>
            <li><Link href="/why-trust-us/">Why Trust Us</Link></li>
            <li><Link href="/investors/">Investors</Link></li>
            <li><Link href="/news-media/">News &amp; Media</Link></li>
            <li><Link href="/careers/">Careers</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
          </ul>
        </nav>
      </div>

      <Disclaimer />
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {site.legalName} · All Rights Reserved</p>
        <ul>
          <li><Link href="/privacy-policy/">Privacy Policy</Link></li>
          <li><Link href="/terms-of-use/">Terms &amp; Conditions</Link></li>
          <li><Link href="/disclaimer/">Disclaimer</Link></li>
          <li><Link href="/credits/">Image Credits</Link></li>
        </ul>
      </div>

      <a href={site.whatsapp} className="wa-float" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"><WhatsApp size={26} /></a>
    </footer>
  );
}
