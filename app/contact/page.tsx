import type { Metadata } from "next";
import Link from "next/link";
import Picture from "@/components/Picture";
import ViewingForm, { OfficeMap } from "@/components/ViewingForm";
import { CopyLine } from "@/components/CareersParts";
import { ArrowRight, Check, Mail, Phone, WhatsApp } from "@/components/Icons";
import { site } from "@/lib/site";
import "../projects/project.css";
import "../careers/careers.css";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact — Schedule a Private Viewing",
  description: "Schedule a private viewing or reach Laadli Group sales, support and careers. Call +91 703-703-0598 or visit our offices in Vrindavan and Noida.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const { corporate, noida } = site.offices;
  return (
    <div className="ct">
      {/* Opening: picture with three one-tap ways to reach us */}
      <header className="ct-open">
        <div className="cr-open-media"><Picture name="contact-hero" alt="Aerial view of a Laadli Group community in Vrindavan at dusk" sizes="100vw" priority /></div>
        <div className="container ct-open-inner">
          <nav className="pj-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Contact</span></nav>
          <p className="ct-deva" lang="hi">हरे कृष्ण · हरे राम</p>
          <h1>Let&rsquo;s Begin <em>Your Journey Home.</em></h1>
          <div className="ct-quick">
            <a href={site.phone.href}><Phone size={20} /><span><small>Call sales</small>{site.phone.display}</span></a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp size={20} /><span><small>WhatsApp</small>Chat with us</span></a>
            <a href="#viewing"><ArrowRight size={20} /><span><small>Site visit</small>Book a viewing</span></a>
          </div>
        </div>
        <span className="pj-note">Artist&rsquo;s impression</span>
      </header>

      {/* Booking */}
      <section className="ct-book" id="viewing">
        <div className="container ct-book-grid">
          <div className="ct-book-intro">
            <p className="pj-kicker">Connect With Us</p>
            <h2 className="pj-h2">Schedule a <em>Private Viewing.</em></h2>
            <p className="pj-intro">Whether you&rsquo;re looking for your dream home, an investment opportunity, or simply want to explore what Vrindavan&rsquo;s spiritual real estate has to offer — share your details and our team will get back to you.</p>
            <ul className="ct-promises">
              <li><Check size={16} /> Response within 24 hours</li>
              <li><Check size={16} /> Dedicated Relationship Manager</li>
              <li><Check size={16} /> Personalised property tours</li>
            </ul>
          </div>
          <ViewingForm />
        </div>
      </section>

      {/* Desks */}
      <section className="cr-sec cr-sec--night">
        <div className="container">
          <div className="pj-head">
            <p className="pj-kicker">Reach Out</p>
            <h2 className="pj-h2">The Right Desk, <em>Right Away.</em></h2>
          </div>
          <div className="ct-desks">
            <article className="ct-desk ct-desk--lead">
              <Phone size={22} />
              <h3>Sales Enquiries</h3>
              <CopyLine label="Phone" value={site.phone.display} href={site.phone.href} />
              <CopyLine label="Email" value={site.email.sales} href={`mailto:${site.email.sales}`} />
              <p className="ct-hours"><span className="pj-dot" /> {site.hours}</p>
            </article>
            <article className="ct-desk">
              <ArrowRight size={22} />
              <h3>Site Visits</h3>
              <p>Visit our projects in Vrindavan with a dedicated Relationship Manager. Personalised property tours can be booked using the form above.</p>
              <a href="#viewing" className="ct-link">Book a site visit <ArrowRight size={15} /></a>
            </article>
            <article className="ct-desk">
              <Mail size={22} />
              <h3>Customer Support</h3>
              <CopyLine label="Email" value={site.email.info} href={`mailto:${site.email.info}`} />
            </article>
            <article className="ct-desk">
              <Mail size={22} />
              <h3>Careers</h3>
              <CopyLine label="Email" value={site.email.hr} href={`mailto:${site.email.hr}`} />
              <CopyLine label="Phone" value={site.hrPhone.display} href={site.hrPhone.href} />
              <Link href="/careers/#openings" className="ct-link">View current openings <ArrowRight size={15} /></Link>
            </article>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="cr-sec cr-sec--parchment">
        <div className="container">
          <div className="pj-head">
            <p className="pj-kicker">Our Location</p>
            <h2 className="pj-h2">Find Us <em>Here.</em></h2>
          </div>
          <OfficeMap offices={[corporate, noida]} />
        </div>
      </section>
    </div>
  );
}
