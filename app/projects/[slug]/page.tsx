import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectGallery from "@/components/ProjectGallery";
import Picture from "@/components/Picture";
import { EnquireButton } from "@/components/Enquiry";
import { ArrowRight, ArrowUpRight, Chevron, Phone, Pin, WhatsApp } from "@/components/Icons";
import { projects, portfolio, delivered, type Project, type Distance } from "@/lib/projects";
import { site } from "@/lib/site";
import manifest from "@/lib/images.json";
import type { ImageName } from "@/components/Picture";

/** Largest built width of an image, for the full-size master plan link. */
const planWidth = (n: ImageName) => Math.max(...manifest[n].widths);
import "../project.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) {
    const record = delivered.find(item => item.slug === slug);
    return record ? { title: record.name, description: record.name + " in the Laadli Group delivered portfolio. Find contact details for project records and owner support.", alternates: {canonical: `/projects/${slug}/`} } : {};
  }
  return {
    title: `${p.name} — ${p.category}, ${p.location}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}/` },
  };
}

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Group travel times so the route reads as stops: "5 min — A · B · C". */
function byTime(list: Distance[]) {
  const out: { time: string; places: string[] }[] = [];
  for (const d of list) {
    const last = out[out.length - 1];
    if (last && last.time === d.time) last.places.push(d.place);
    else out.push({ time: d.time, places: [d.place] });
  }
  return out;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) {
    const record = delivered.find(item => item.slug === slug);
    if (!record) notFound();
    return <ArchiveEntry record={record} />;
  }
  const others = projects.filter((x) => x.slug !== p.slug);
  const d = p.detail;
  const upcoming = p.status === "Coming Soon";

  const tabs = d
    ? [
        ["overview", "Overview"], ["highlights", "Highlights"], ["amenities", "Amenities"],
        ["plan", "Master Plan"], ["location", "Location"], ["gallery", "Gallery"], ["faqs", "FAQs"],
      ]
    : [];

  return (
    <div className="pj">

      <header className="pj-open">
        <div className="pj-open-bg" aria-hidden>{p.devanagari ?? p.name}</div>
        <div className="container pj-open-grid">
          <div className="pj-open-text" data-hero-fade>
            <nav className="pj-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span><Link href="/projects/">Our Projects</Link><span>/</span><span aria-current="page">{p.name}</span>
            </nav>
            <p className="pj-tag"><span className="pj-dot" />{d ? `${d.keyFacts.find((f) => f.label === "Status")?.value ?? "Residential Plots"} · ${p.location.split(",")[0]}` : p.status ?? p.category}</p>
            <h1 className="pj-name"><small>Laadli</small>{p.name.replace("Laadli ", "")}</h1>
            <p className="pj-headline">{d?.headline ?? p.summary}</p>
            <p className="pj-address"><Pin size={16} /> {d?.address ?? p.location}</p>
            <div className="btn-row">
              <EnquireButton project={p.name} intent={upcoming ? "Register interest" : "Book a site visit"}>{upcoming ? "Register interest" : "Book a site visit"} <ArrowRight size={16} /></EnquireButton>
              {d ? <EnquireButton project={p.name} intent="Request brochure" className="btn btn--outline">Request brochure</EnquireButton> : <a href="#overview" className="btn btn--outline">Overview</a>}
            </div>
          </div>
          <figure className="pj-pano pj-zoom">
            <div data-hero-image>
              <Picture name={p.image} alt={`${p.name}, artist’s impression`} sizes="(min-width: 960px) 50vw, 96vw" priority />
            </div>
            <figcaption>Artist&rsquo;s impression</figcaption>
          </figure>
        </div>
        <div className="container">
          <dl className="pj-ledger">
            {(d?.keyFacts ?? [
              { label: "Location", value: p.location },
              { label: "Project Type", value: p.category },
              { label: "Status", value: p.status ?? "Enquire for details" },
              { label: "Developer", value: "Laadli Group, since 2010" },
            ]).map((f) => (<div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>))}
          </dl>
        </div>
      </header>

      {d && (
        <nav className="pj-tabs" aria-label="On this page">
          <div className="container">
            <ul>{tabs.map(([id, label]) => (<li key={id}><a href={`#${id}`}>{label}</a></li>))}</ul>
            <EnquireButton project={p.name} className="btn btn--gold btn--small">Enquire Now</EnquireButton>
          </div>
        </nav>
      )}

      {d ? <Full p={p} d={d} /> : <Brief p={p} />}

      {/* ── More projects ── */}
      <section className="pj-more">
        <div className="container">
          <div className="pj-head">
            <p className="pj-kicker">Also by Laadli Group</p>
            <h2 className="pj-h2">More Places to <em>Come Home.</em></h2>
          </div>
          <div className="pj-more-row">
            {others.map((o) => (
              <Link href={`/projects/${o.slug}/`} className="pj-more-card" key={o.slug}>
                <div className="pj-zoom"><Picture name={o.image} alt="" sizes="(min-width: 900px) 30vw, 80vw" /></div>
                <div>
                  <p className="pj-more-meta">{o.status ?? o.category}</p>
                  <h3>{o.name}</h3>
                  <p className="pj-more-loc">{o.location}</p>
                </div>
                <ArrowUpRight size={22} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing ── */}
      <section className="pj-close">
        <div className="pj-zoom pj-close-media"><Picture name={d?.closing.image ?? "yamuna-dusk"} alt="" sizes="100vw" /></div>
        <div className="container pj-close-inner">
          <p className="pj-kicker">Begin Your Next Chapter</p>
          <h2 className="pj-h2">{d?.closing.title ?? <>Be the First to <em>Know.</em></>}</h2>
          <p>{d?.closing.text ?? `Speak to our sales team for details, pricing and availability at ${p.name}.`}</p>
          <div className="btn-row">
            <EnquireButton project={p.name} intent={upcoming ? "Register interest" : "Book a site visit"}>{upcoming ? "Register interest" : "Book a site visit"} <ArrowRight size={16} /></EnquireButton>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--light"><WhatsApp size={18} /> WhatsApp Us</a>
          </div>
        </div>
      </section>

      <p className="container pj-disclaimer">
        Disclaimer: The images, layouts and visuals shown are artistic impressions and are for representation purposes only. Amenities, specifications{d?.growth ? ", infrastructure plans" : ""} and travel times are indicative and subject to change. This page does not constitute an offer or contract. Please verify all details, including approvals, plot sizes, pricing and terms, with our sales team before making any decision.
      </p>

      <div className="enquire-bar">
        <div className="container">
          <p><small>Our Projects · {p.category}</small>{p.name}</p>
          <div className="btn-row">
            <a href={site.phone.href} className="btn btn--light btn--small" aria-label={`Call ${site.phone.display}`}><Phone size={15} /> Call</a>
            <EnquireButton project={p.name} className="btn btn--gold btn--small">Enquire Now</EnquireButton>
          </div>
        </div>
      </div>
    </div>
  );
}

type Detail = NonNullable<Project["detail"]>;

function Full({ p, d }: { p: Project; d: Detail }) {
  const short = p.name.replace("Laadli ", "");
  const pictured = d.highlights.items.every((h) => h.image);
  const amenPics = d.amenities.items.every((a) => a.image);
  return (
    <>
      {/* ── About ── */}
      <section className="pj-sec" id="overview">
        <div className="container pj-about">
          <div className="pj-about-head">
            <p className="pj-kicker">About the Project</p>
            <h2 className="pj-h2" data-split>{d.aboutTitle}</h2>
          </div>
          <div className="pj-about-body">
            {d.about.map((t, i) => (<p key={i} className={i === 0 ? "pj-first" : undefined} data-reveal>{t}</p>))}
            <ul className="pj-near" data-stagger>
              {d.nearby.map((n) => (<li key={n.place}><b>{n.time.replace(" min", "")}<small>min</small></b><span>{n.place}</span></li>))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Why this place: a lead picture and a mosaic of picture cards ── */}
      <section className="pj-sec pj-sec--peacock">
        <div className="container">
          <div className="pj-head pj-head--split">
            <div>
              <p className="pj-kicker">{d.whyPlace.eyebrow}</p>
              <h2 className="pj-h2" data-split>{d.whyPlace.title}</h2>
            </div>
            <p className="pj-intro" data-reveal>{d.whyPlace.intro}</p>
          </div>
          <div className="pj-why">
            <figure className="pj-zoom pj-why-lead"><Picture name={d.whyPlace.image} alt="" sizes="(min-width: 1000px) 40vw, 92vw" /></figure>
            <ul className="pj-why-grid" data-stagger>
              {d.whyPlace.items.map((it, i) => (
                <li key={it.title} className={it.image ? "has-pic" : "no-pic"}>
                  {it.image && <div className="pj-zoom"><Picture name={it.image} alt="" sizes="(min-width: 1000px) 18vw, 46vw" /></div>}
                  <span>{pad(i)}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Highlights ── */}
      <section className="pj-sec pj-sec--parchment" id="highlights">
        <div className="container">
          <div className="pj-head">
            <p className="pj-kicker">Project Highlights</p>
            <h2 className="pj-h2" data-split>{d.highlights.title}</h2>
          </div>
          {pictured ? (
            <ul className="pj-cards" data-stagger>
              {d.highlights.items.map((it, i) => (
                <li key={it.title} className="pj-zoom">
                  <Picture name={it.image!} alt="" sizes="(min-width: 1000px) 25vw, 92vw" />
                  <div><span>{pad(i)}</span><h3>{it.title}</h3><p>{it.text}</p></div>
                </li>
              ))}
            </ul>
          ) : (
            <ul className={`pj-bento pj-bento--${d.highlights.items.length}`} data-stagger>
              {d.highlights.items.map((it, i) => (
                <li key={it.title}><span className="pj-bento-n">{pad(i)}</span><h3>{it.title}</h3><p>{it.text}</p></li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ── Story: picture in a frame, text beside it ── */}
      <section className="pj-sec pj-sec--night">
        <div className="container pj-story">
          <figure className="pj-zoom pj-story-media">
            <Picture name={d.story.image} alt={d.story.caption} sizes="(min-width: 1000px) 38vw, 92vw" />
            <figcaption>{d.story.caption}</figcaption>
          </figure>
          <div className="pj-story-text">
            <p className="pj-kicker">{d.story.eyebrow}</p>
            <h2 className="pj-h2" data-split>{d.story.title}</h2>
            {d.story.text.map((t, i) => (<p key={i} data-reveal>{t}</p>))}
            <EnquireButton project={p.name} intent="Book a site visit">Book a Site Visit <ArrowRight size={16} /></EnquireButton>
          </div>
        </div>
      </section>

      {/* ── Faith circuit ── */}
      {d.faith && (
        <section className="pj-sec pj-sec--peacock">
          <div className="container">
            <div className="pj-head">
              <p className="pj-kicker">Religious Connectivity</p>
              <h2 className="pj-h2" data-split>{d.faith.title}</h2>
            </div>
          </div>
          <ul className="pj-strip" data-stagger>
            {d.faith.items.map((it, i) => (
              <li key={it.title}><span>{pad(i)}</span><h3>{it.title}</h3><p>{it.text}</p></li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Amenities ── */}
      <section className="pj-sec pj-sec--parchment" id="amenities">
        <div className="container">
          <div className="pj-head pj-head--split">
            <div>
              <p className="pj-kicker">Amenities</p>
              <h2 className="pj-h2" data-split>{d.amenities.title}</h2>
            </div>
            <p className="pj-intro" data-reveal>{d.amenities.intro}</p>
          </div>
          {amenPics ? (
            <ul className="pj-amen-grid" data-stagger>
              {d.amenities.items.map((a, i) => (
                <li key={a.name} className="pj-zoom">
                  <Picture name={a.image!} alt={a.name} sizes="(min-width: 1000px) 30vw, 46vw" />
                  <p><span>{pad(i)}</span>{a.name}</p>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="pj-amen-tiles" data-stagger>
              {d.amenities.items.map((a, i) => (<li key={a.name}><span>{pad(i)}</span>{a.name}</li>))}
            </ul>
          )}
          <p className="pj-small">Amenities are as per the project plan and subject to change.</p>
        </div>
      </section>

      {/* ── Master plan ── */}
      <section className="pj-sec" id="plan">
        <div className="container pj-plan">
          <a className="pj-zoom pj-plan-media" href={`/images/${d.plan.image}-${planWidth(d.plan.image)}.webp`} target="_blank" rel="noopener noreferrer" aria-label="Open the master plan full size">
            <Picture name={d.plan.image} alt={`Master plan of ${p.name}, artist's impression`} sizes="(min-width: 1000px) 56vw, 92vw" />
            <span className="pj-plan-tap">Tap to enlarge</span>
          </a>
          <div className="pj-plan-text">
            <p className="pj-kicker">Master Plan</p>
            <h2 className="pj-h2" data-split>{d.plan.title}</h2>
            <p className="pj-intro" data-reveal>{d.plan.text}</p>
            <dl className="pj-plan-facts">
              {d.keyFacts.filter((f) => f.label === "Total Land Area" || f.label === "Project Type").map((f) => (<div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>))}
            </dl>
            <p className="pj-small">For the approved layout, available plot sizes and pricing, please contact our sales team.</p>
            <EnquireButton project={p.name} intent="Request master plan" className="btn btn--ink">Request Master Plan <ArrowRight size={16} /></EnquireButton>
          </div>
        </div>
      </section>

      {/* ── Location: the map beside the route of travel times ── */}
      <section className="pj-sec pj-sec--night" id="location">
        <div className="container">
          <div className="pj-head pj-head--split">
            <div>
              <p className="pj-kicker">Location Advantage</p>
              <h2 className="pj-h2" data-split>Close to Everything <em>That Matters.</em></h2>
            </div>
            <p className="pj-intro"><Pin size={16} /> {d.address}</p>
          </div>
          <div className="pj-route-wrap">
            <figure className="pj-map">
              <div className="pj-zoom"><Picture name={d.map} alt={`Location map of ${p.name}`} sizes="(min-width: 1000px) 56vw, 92vw" /></div>
              <figcaption>
                <span>Map not to scale. Travel times are approximate.</span>
                <a className="btn btn--light btn--small" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name} ${d.address}`)}`} target="_blank" rel="noopener noreferrer"><Pin size={15} /> Get Directions</a>
              </figcaption>
            </figure>
            <ol className="pj-route" data-stagger>
              {byTime(d.connectivity).map((g) => (
                <li key={g.time}><b>{g.time}</b><ul>{g.places.map((x) => (<li key={x}>{x}</li>))}</ul></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Named spaces (Shyamavan) ── */}
      {d.places && (
        <section className="pj-sec pj-sec--parchment">
          <div className="container">
            <div className="pj-head pj-head--split">
              <div>
                <p className="pj-kicker">Life at {short}</p>
                <h2 className="pj-h2" data-split>Spaces Named for <em>Shyam Ji.</em></h2>
              </div>
              <p className="pj-intro" data-reveal>Every garden, avenue and gathering place in the township carries a name drawn from the stories of Khatu and Braj.</p>
            </div>
          </div>
          <ul className="pj-places-row" data-stagger>
            {d.places.map((x, i) => (
              <li key={x.name} className="pj-zoom">
                <Picture name={x.image} alt={x.name} sizes="(min-width: 900px) 34vw, 80vw" />
                <p><span>{pad(i)}</span>{x.name}</p>
              </li>
            ))}
          </ul>
          <p className="container pj-small">Images are artistic impressions / indicative only.</p>
        </section>
      )}

      {/* ── Nature (Govindvan) ── */}
      {d.nature && (
        <section className="pj-sec pj-sec--parchment">
          <div className="container pj-story pj-story--flip">
            <figure className="pj-zoom pj-story-media"><Picture name={d.nature.image} alt="" sizes="(min-width: 1000px) 38vw, 92vw" /></figure>
            <div className="pj-story-text">
              <p className="pj-kicker">A Life Close to Nature</p>
              <h2 className="pj-h2" data-split>{d.nature.title}</h2>
              {d.nature.text.map((t, i) => (<p key={i} data-reveal>{t}</p>))}
            </div>
          </div>
        </section>
      )}

      {/* ── Growth ── */}
      {d.growth && (
        <section className="pj-sec pj-sec--night">
          <div className="container">
            <div className="pj-head pj-head--split">
              <div>
                <p className="pj-kicker">Investment Advantage</p>
                <h2 className="pj-h2" data-split>{d.growth.title}</h2>
              </div>
              <p className="pj-intro" data-reveal>{d.growth.intro}</p>
            </div>
            <dl className="pj-stats" data-stagger>
              {d.growth.stats.map((s) => (<div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>))}
            </dl>
            <ol className="pj-index" data-stagger>
              {d.growth.items.map((it, i) => (<li key={it.title}><span>{pad(i)}</span><h3>{it.title}</h3><p>{it.text}</p></li>))}
            </ol>
            <p className="pj-small">{d.growth.note}</p>
          </div>
        </section>
      )}

      {/* ── Gallery ── */}
      <section className="pj-sec" id="gallery">
        <div className="container">
          <div className="pj-head">
            <p className="pj-kicker">Gallery</p>
            <h2 className="pj-h2" data-split>A Glimpse of <em>{short}.</em></h2>
          </div>
          <ProjectGallery items={d.gallery} />
          <p className="pj-small">Images are artistic impressions / indicative only.</p>
        </div>
      </section>

      {/* ── Promise ── */}
      <section className="pj-sec pj-sec--parchment pj-promise">
        <div className="container--narrow">
          <span className="pj-quote" aria-hidden>&ldquo;</span>
          <h2 className="pj-h2" data-split>{d.promise.title}</h2>
          <p data-reveal>{d.promise.text}</p>
          <Link href="/why-trust-us/" className="link-arrow">Why Customers Trust Us <ArrowRight size={16} /></Link>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="pj-sec" id="faqs">
        <div className="container pj-faq">
          <div>
            <p className="pj-kicker">FAQs</p>
            <h2 className="pj-h2" data-split>Frequently Asked <em>Questions.</em></h2>
            <p className="pj-intro">Can&rsquo;t find what you&rsquo;re looking for? Our team is happy to help.</p>
            <a href={site.phone.href} className="btn btn--ink"><Phone size={16} /> Call {site.phone.display}</a>
          </div>
          <div className="pj-faq-list">
            {d.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary><span>{f.q}</span><Chevron size={18} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* A project with no published brochure yet: only what is verified, and a way to register interest. */
function Brief({ p }: { p: Project }) {
  const prelaunch = p.status === "Coming Soon";
  return (
    <section className="pj-sec" id="overview">
      <div className="container pj-about">
        <div className="pj-about-head">
          <p className="pj-kicker">{prelaunch ? "Pre-Launch" : "Overview"}</p>
          <h2 className="pj-h2">{prelaunch ? <>Registrations <em>Now Open.</em></> : <>{p.category}, <em>{p.location.split(",")[0]}.</em></>}</h2>
        </div>
        <div className="pj-about-body">
          <p className="pj-first">{p.summary}</p>
          <p>{prelaunch
            ? "Pre-launch registrations are open. Share your details and our team will be the first to send you the layout, plot sizes and pricing as they are announced."
            : "Configurations, pricing and current availability are shared directly by our sales team, so you always get accurate, up-to-date details."}</p>
          <ul className="pj-places">{p.facts.map((f) => (<li key={f}>{f}</li>))}</ul>
          <EnquireButton project={p.name} intent={prelaunch ? "Register interest" : undefined}>{prelaunch ? "Register Interest" : "Enquire Now"} <ArrowRight size={16} /></EnquireButton>
        </div>
      </div>
    </section>
  );
}

function ArchiveEntry({ record }: { record: typeof delivered[number] }) {
  return (
    <>
      <header className="record center">
        <nav className="pj-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span><Link href="/projects/#delivered">Delivered projects</Link>
        </nav>
        <p className="blessing" lang="hi">श्री राधे</p>
        <h1 className="display" data-hero-title>{record.name}</h1>
        <p>Delivered by Laadli Group</p>
      </header>
      <section className="section section--tight">
        <div className="container archive">
          <div className="split-text">
            <p className="eyebrow">Owner support</p>
            <h2 className="title" data-split>Questions about <em>{record.name}?</em></h2>
            <p className="lead">Contact the Vrindavan office for project records, a site address or help with an existing property. Include your plot or unit number if you have one.</p>
            <div className="btn-row">
              <a className="btn btn--ink" href={`mailto:${site.email.info}?subject=${encodeURIComponent(record.name + " owner support")}`}>Email support <ArrowUpRight /></a>
              <a className="btn btn--outline" href={site.phone.href}>{site.phone.display}</a>
            </div>
          </div>
          <div>
            <p className="eyebrow">Also delivered</p>
            <div className="archive-links" data-stagger>
              {delivered.filter(d => d !== record).map(d => <Link key={d.slug} href={`/projects/${d.slug}/`}>{d.name} <ArrowUpRight /></Link>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
