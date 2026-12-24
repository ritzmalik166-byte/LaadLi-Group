import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Closing from "@/components/Closing";
import ContactForm from "@/components/ContactForm";
import { ArrowRight } from "@/components/Icons";
import { site, stats } from "@/lib/site";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Investors",
  description: "Investment and partnership enquiries for Laadli Group (Laadli Infra Private Limited): our portfolio in Vrindavan and Khatu Shyam, at a glance.",
  alternates: { canonical: "/investors/" },
};

export default function InvestorsPage() {
  return (
    <>
      <PageHero
        image="township-aerial"
        alt="Aerial view of a Laadli Group community at dusk"
        eyebrow="Investors"
        title={<>Investor <em>enquiries</em></>}
        lead="Explore our portfolio in Vrindavan and Khatu Shyam Ji, or contact our team about a partnership."
        crumbs={[{ label: "Investors" }]}
        note="Artist's impression"
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>At a Glance</p>
              <h2 className="title" data-split>{site.legalName}</h2>
            </div>
            <p className="lead" data-reveal>Laadli Group is a real estate developer devoted to creating thoughtfully designed homes in and around Vrindavan, Mathura.</p>
          </div>
          <dl className="stats" data-stagger style={{ marginTop: 0 }}>
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <dd><span data-count={s.value}>{s.value.toLocaleString("en-IN")}</span>{s.suffix}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Portfolio</p>
              <h2 className="title" data-split>Where We <em>Build.</em></h2>
            </div>
            <Link href="/projects/" className="link-arrow" data-reveal>View All Projects <ArrowRight size={16} /></Link>
          </div>
          <ul className="grid grid--4" data-stagger>
            {projects.map((p) => (
              <li key={p.slug}>
                <p className="cell-meta" style={{ color: "var(--gold-soft)" }}>{p.status || p.category}</p>
                <h3 className="cell-title"><Link href={`/projects/${p.slug}/`}>{p.name} <ArrowRight size={16}/></Link></h3>
                <p className="cell-text">{p.status ? `${p.category} · ` : ""}{p.location}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--parchment" id="enquire">
        <div className="container contact-grid">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Investor Enquiries</p>
            <h2 className="title" data-split>Let&rsquo;s Begin a <em>Conversation.</em></h2>
            <p className="lead" data-reveal>Whether you are considering a plot as an investment or exploring a partnership with Laadli Group, our team will share the relevant details with you directly.</p>
            <p className="body" data-reveal>Nothing on this website constitutes an offer or an invitation to invest. Please verify all details independently with our team and take appropriate advice before making any decision. See our <Link className="text-link" href="/disclaimer/">Disclaimer</Link>.</p>
            <p className="body" data-reveal>Call <a className="text-link" href={site.phone.href}>{site.phone.display}</a> or write to <a className="text-link" href={`mailto:${site.email.info}`}>{site.email.info}</a>.</p>
          </div>
          <div className="contact-card" data-reveal>
            <h3 className="subtitle">Request a Call Back</h3>
            <p>Fill in your details and we&rsquo;ll get back to you shortly.</p>
            <ContactForm subject="Investor enquiry from Laadli Group website" optionLabel="Enquiry Type" options={["Investing in a plot or home", "Partnership / joint development", "Channel partner", "Other"]} />
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
