import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import Closing from "@/components/Closing";
import { ArrowRight } from "@/components/Icons";
import { site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Founded in Vrindavan in 2010, Laadli Group takes its name from Shri Radha Rani Ji, lovingly called Laadli Ji in Braj.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="keshi-ghat"
        alt="Keshi Ghat on the Yamuna in Vrindavan at dusk"
        eyebrow="Our Story"
        title={<>A name from <em>Barsana</em></>}
        lead="Founded in Vrindavan in 2010, Laadli Group takes its name from Shri Radha Rani Ji, lovingly called Laadli Ji in Braj."
        crumbs={[{ label: "Our Story" }]}
        note="Keshi Ghat, Vrindavan · Photograph: Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0"
      >
        <Link className="btn btn--gold" href="/shri-radha/">Our dedication <ArrowRight /></Link>
      </PageHero>

      <section className="section">
        <div className="container center">
          <p className="eyebrow" data-reveal>Rooted in Vrindavan</p>
          <p className="statement" data-fill>Every residence we create is shaped with <em>reverence</em> for what this land means to those who call it home.</p>
        </div>
      </section>

      <section className="section section--parchment">
        <div className="container stack">
          <div className="split">
            <figure className="split-media">
              <div className="frame frame--parallax" data-clip="side"><Picture name="township-aerial" alt="Aerial view of a Laadli Group community at dusk" sizes="(min-width: 1024px) 44vw, 92vw" parallax={10} /><span className="frame-note">Artist&rsquo;s impression</span></div>
            </figure>
            <div className="split-text">
              <p className="eyebrow" data-reveal>Who We Are</p>
              <h2 className="title" data-split>Homes Shaped by <em>Care.</em></h2>
              <p className="lead" data-reveal>Laadli Group is a real estate developer devoted to creating thoughtfully designed homes in and around Vrindavan, Mathura.</p>
              <p className="body" data-reveal>We bring together modern architecture, considered planning, and an abiding respect for the spiritual heritage of the region. For us, development is not merely about building structures — it is about crafting spaces where families can live with comfort, dignity, and a sense of belonging.</p>
            </div>
          </div>

          <div className="split split--flip">
            <figure className="split-media">
              <div className="frame" data-clip="side"><Picture name="madan-mohan-temple" alt="The red sandstone Shri Radha Madan Mohan Temple in Vrindavan" sizes="(min-width: 1024px) 44vw, 92vw" /></div>
              <figcaption className="caption">Shri Radha Madan Mohan Temple, Vrindavan. Photograph: Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0</figcaption>
            </figure>
            <div className="split-text">
              <p className="eyebrow" data-reveal>Our Vision</p>
              <h2 className="title" data-split>Tradition and Today, <em>in Harmony.</em></h2>
              <p className="lead" data-reveal>We envision Vrindavan as a place where the warmth of tradition and the ease of contemporary living exist in harmony.</p>
              <p className="body" data-reveal>Our goal is to develop residences and communities that honour the sanctity of this land while meeting the aspirations of today&rsquo;s homebuyers — thoughtfully located, well built, and designed to stand the test of time.</p>
            </div>
          </div>

          <div className="split">
            <figure className="split-media">
              <div className="frame frame--arch" data-clip="side" style={{ maxWidth: 460 }}><Picture name="radha-krishna-kadamba" alt="Shri Krishna playing the flute with Shri Radha beside him in a sunlit grove" sizes="(min-width: 1024px) 34vw, 80vw" /></div>
              <figcaption className="caption">Devotional artwork.</figcaption>
            </figure>
            <div className="split-text">
              <p className="eyebrow" data-reveal>Our Philosophy</p>
              <h2 className="title" data-split>A Home Is a <em>Sanctuary.</em></h2>
              <p className="lead" data-reveal>&ldquo;Where Dreams Come Home&rdquo; is more than a tagline — it is our commitment.</p>
              <p className="body" data-reveal>We believe a home is a sanctuary, a place of peace and permanence. Every project is guided by attention to detail, quality of construction, and a deep respect for the devotional spirit of Vrindavan. We build not just for the present, but as a lasting part of this timeless landscape.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-media frame frame--parallax"><Picture name="vishram-ghat" alt="Vishram Ghat on the Yamuna in Mathura at blue hour" sizes="100vw" parallax={10} /></div>
        <div className="container band-content">
          <p className="eyebrow" data-reveal>Why Vrindavan</p>
          <h2 className="title" data-split>A Connection to <em>Something Greater.</em></h2>
          <p className="lead" data-reveal>Vrindavan holds a special place in the hearts of millions — a land woven into the story of Shri Krishna and a destination of enduring devotion. Owning a home here is both a personal milestone and a connection to something greater.</p>
          <p className="lead" data-reveal>We are proud to develop in this sacred geography, creating homes that let residents live close to the culture, faith, and serenity that define it.</p>
          <Link href="/vrindavan/" className="link-arrow" data-reveal>Discover Vrindavan <ArrowRight size={16} /></Link>
          <p className="caption">Vishram Ghat, Mathura. Photograph: Umang108 / Wikimedia Commons, CC BY-SA 4.0</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Laadli in Numbers</p>
              <h2 className="title" data-split>A Journey Measured in <em>Families.</em></h2>
            </div>
            <div className="btn-row" data-reveal>
              <Link href="/leadership/" className="btn btn--ink">Leadership</Link>
              <Link href="/directors-message/" className="btn btn--outline">Director’s message</Link>
              <Link href="/why-trust-us/" className="btn btn--outline">Why trust us</Link>
            </div>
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

      <section className="section section--night section--tight">
        <div className="container split split--top">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Get in Touch</p>
            <h2 className="title" data-split>We Would Love to Help You Find Your Home in <em>Vrindavan.</em></h2>
          </div>
          <div className="office" data-reveal>
            <h3>{site.legalName}</h3>
            <address>Near Omaxe Eternity, Omaxe–Chandrodaya Temple Road,<br />Vrindavan, Mathura, Uttar Pradesh – 281121</address>
            <p style={{ marginBottom: 22 }}>Phone: <a className="text-link" href={site.phone.href}>{site.phone.display}</a></p>
            <Link href="/contact/" className="btn btn--gold">Contact Us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
