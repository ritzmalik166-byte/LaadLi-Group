import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import Closing from "@/components/Closing";
import { EnquireButton } from "@/components/Enquiry";
import { ArrowRight, Check, WhatsApp, Phone } from "@/components/Icons";
import { detailedProjects, projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return detailedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = detailedProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.category}, ${p.location}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}/` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = detailedProjects.find((x) => x.slug === slug);
  if (!p || !p.detail) notFound();
  const d = p.detail;
  const others = projects.filter((x) => x.slug !== p.slug && x.detail);

  return (
    <>
      <PageHero
        image={p.image}
        alt={`The entrance gateway of ${p.name}`}
        eyebrow={`Our Projects · ${p.category}`}
        title={p.name}
        lead={p.location}
        crumbs={[{ label: "Our Projects", href: "/projects/" }, { label: p.name }]}
        note="Artist's impression"
        position="50% 60%"
      >
        <EnquireButton project={p.name}>Enquire Now <ArrowRight size={16} /></EnquireButton>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--light"><WhatsApp size={18} /> WhatsApp Us</a>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Overview</p>
            <h2 className="title" data-split>{d.overviewTitle}</h2>
            {d.overview.map((t, i) => (<p className={i === 0 ? "lead" : "body"} data-reveal key={i}>{t}</p>))}
            <ul className="proj-facts" data-reveal>{p.facts.map((f) => (<li key={f}>{f}</li>))}</ul>
          </div>
          <figure className="split-media">
            <div className="frame" data-clip="side"><Picture name={d.context.image} alt={d.context.caption} sizes="(min-width: 1024px) 44vw, 92vw" /></div>
            <figcaption className="caption">{d.context.caption} {d.context.credit}.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Why {p.name}</p>
              <h2 className="title" data-split>{d.highlightsTitle}</h2>
            </div>
          </div>
          <ul className="grid grid--4" data-stagger>
            {d.highlights.map((h, i) => (
              <li key={h.title}>
                <span className="cell-index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="cell-title">{h.title}</h3>
                <p className="cell-text">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--parchment">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Configurations</p>
              <h2 className="title" data-split>Choose Your <em>Plot Size.</em></h2>
            </div>
          </div>
          <ul className="grid grid--3" data-stagger>
            {d.plots.map((pl) => (
              <li key={pl.name}>
                <p className="cell-meta">{pl.tier}</p>
                <h3 className="cell-title">{pl.name}</h3>
                <p className="cell-size">{pl.size}</p>
                <p className="cell-text">{pl.text}</p>
              </li>
            ))}
          </ul>
          <p className="note" data-reveal>{d.plotNote}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Lifestyle</p>
              <h2 className="title" data-split>Resort-Style <em>Township Living.</em></h2>
            </div>
          </div>
          <ul className="grid grid--4" data-stagger>
            {d.lifestyle.map((l, i) => (
              <li key={l.title}>
                <span className="cell-index">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="cell-title">{l.title}</h3>
                <p className="cell-text">{l.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--midnight">
        <div className="container split split--top">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Location</p>
            <h2 className="title" data-split>Where Devotion Meets <em>Convenience.</em></h2>
            <p className="lead" data-reveal>{p.location}</p>
          </div>
          <ul className="ticks" data-stagger>
            {d.location.map((l) => (<li key={l}><Check /> <span>{l}</span></li>))}
          </ul>
        </div>
      </section>

      <section className="section section--parchment">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Gallery</p>
              <h2 className="title" data-split>A Glimpse of <em>{p.name}.</em></h2>
            </div>
            <p className="lead" data-reveal>A render of the {p.name} gateway, with representative Laadli township views.</p>
          </div>
          <div className="gallery">
            <div className="frame" data-clip="rise"><Picture name={p.image} alt={`${p.name} entrance gateway`} sizes="(min-width: 800px) 60vw, 92vw" /><span className="frame-note">Artist&rsquo;s impression</span></div>
            <div className="frame" data-clip="rise"><Picture name="masterplan" alt="Township layout seen from above" sizes="(min-width: 800px) 36vw, 92vw" /><span className="frame-note">Artist&rsquo;s impression</span></div>
            <div className="frame" data-clip="rise"><Picture name="township-aerial" alt="Township avenues and central greens at dusk" sizes="(min-width: 800px) 36vw, 92vw" /><span className="frame-note">Artist&rsquo;s impression</span></div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--tight">
          <div className="container">
            <p className="eyebrow" data-reveal>Also by Laadli Group</p>
            <div className="story-cards" data-stagger>
              {others.map((o) => (
                <Link href={`/projects/${o.slug}/`} className="story-card" key={o.slug}>
                  <div className="frame"><Picture name={o.image} alt="" sizes="(min-width: 900px) 30vw, 92vw" /></div>
                  <p className="story-card-tag">{o.category}</p>
                  <h3 className="subtitle">{o.name} <ArrowRight size={20} /></h3>
                  <p>{o.location}</p>
                </Link>
              ))}
              <Link href="/projects/" className="story-card">
                <div className="frame"><Picture name="heights" alt="" sizes="(min-width: 900px) 30vw, 92vw" /></div>
                <p className="story-card-tag">Portfolio</p>
                <h3 className="subtitle">All Projects <ArrowRight size={20} /></h3>
                <p>Vrindavan · Khatu Shyam</p>
              </Link>
            </div>
          </div>
        </section>
      )}

      <Closing
        title={<>Come, See Where <em>Dreams Come Home.</em></>}
        text={`Speak to our sales team for current availability, pricing and a guided tour of ${p.name}.`}
        project={p.name}
      />

      <div className="enquire-bar">
        <div className="container">
          <p><small>Our Projects · {p.category}</small>{p.name}</p>
          <div className="btn-row">
            <a href={site.phone.href} className="btn btn--light btn--small" aria-label={`Call ${site.phone.display}`}><Phone size={15} /> Call</a>
            <EnquireButton project={p.name} className="btn btn--gold btn--small">Enquire Now</EnquireButton>
          </div>
        </div>
      </div>
    </>
  );
}
