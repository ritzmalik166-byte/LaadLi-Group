import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Check, Mail, Phone, Pin, ArrowUpRight } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Let's Build Your Dream Together",
  description: "Schedule a private viewing or request a callback from Laadli Group. Call +91 703-703-0598 or visit our offices in Vrindavan and Noida.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const { corporate, noida } = site.offices;
  return (
    <>
      <PageHero
        image="township-aerial"
        alt="Aerial view of a Laadli Group community in Vrindavan at dusk"
        eyebrow="Connect With Us"
        title={<>Let&rsquo;s Build Your Dream <em>Together.</em></>}
        lead="हरे कृष्ण · हरे राम"
        crumbs={[{ label: "Contact" }]}
        note="Artist's impression"
      />

      <section className="section" id="enquire">
        <div className="container contact-grid">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Get in Touch</p>
            <h2 className="title" data-split>We&rsquo;re Here <em>to Help.</em></h2>
            <p className="lead" data-reveal>Whether you&rsquo;re looking for your dream home, an investment opportunity, or simply want to explore what Vrindavan&rsquo;s spiritual real estate has to offer — we&rsquo;re here to help.</p>
            <ul className="ticks" data-stagger style={{ marginTop: 34 }}>
              <li><Check /> <span>Response within 24 hours</span></li>
              <li><Check /> <span>Dedicated Relationship Manager</span></li>
              <li><Check /> <span>Personalized Property Tours</span></li>
            </ul>
          </div>
          <div className="contact-card" data-reveal>
            <h2 className="subtitle">Schedule a Private Viewing</h2>
            <p>Fill in your details and we&rsquo;ll get back to you shortly.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section section--parchment section--tight">
        <div className="container">
          <p className="eyebrow" data-reveal>Reach Out</p>
          <h2 className="title" data-split style={{ marginBottom: "clamp(36px, 5vw, 64px)" }}>We&rsquo;re Here <em>For You.</em></h2>
          <div className="reach reach--4" data-stagger>
            <a href={corporate.map} target="_blank" rel="noopener noreferrer">
              <Pin size={22} /><h3>Visit</h3><p>Vrindavan, Mathura District, Uttar Pradesh</p><small>View on map <ArrowUpRight size={13} /></small>
            </a>
            <a href={site.phone.href}>
              <Phone size={22} /><h3>Call</h3><p>{site.phone.display}</p><small>{site.hours}</small>
            </a>
            <a href={`mailto:${site.email.info}`}>
              <Mail size={22} /><h3>Email</h3><p>{site.email.info}</p><small>Sales: {site.email.sales}</small>
            </a>
            <a href={`mailto:${site.email.hr}`}>
              <Mail size={22} /><h3>Careers</h3><p>{site.email.hr}</p><small>HR desk</small>
            </a>
          </div>
        </div>
      </section>

      <section className="section section--midnight">
        <div className="container">
          <p className="eyebrow" data-reveal>Our Location</p>
          <h2 className="title" data-split style={{ marginBottom: "clamp(36px, 5vw, 64px)" }}>Find Us <em>Here.</em></h2>
          <div className="offices" data-stagger>
            {[corporate, noida].map((o) => (
              <div className="office" key={o.title}>
                <h3>{o.title}</h3>
                <address>{o.lines.map((l) => (<span key={l}>{l}<br /></span>))}</address>
                <a href={o.map} target="_blank" rel="noopener noreferrer" className="link-arrow">View on Map <ArrowUpRight size={16} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
