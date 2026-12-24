import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import Closing from "@/components/Closing";
import { ArrowRight } from "@/components/Icons";
import { values } from "@/lib/content";

export const metadata: Metadata = {
  title: "Leadership & Values",
  description: "The vision and values that guide Laadli Group: customer delight, ownership, result orientation, empowerment and ethics.",
  alternates: { canonical: "/leadership/" },
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        image="madan-mohan-temple"
        alt="The red sandstone Shri Radha Madan Mohan Temple in Vrindavan"
        eyebrow="Leadership"
        title={<>Shivam <em>Chaudhary</em></>}
        lead="Director, Laadli Group. His work centres on a question familiar to families in Braj. How can a growing neighbourhood keep the quiet that drew them here?"
        crumbs={[{ label: "Leadership" }]}
        note="Shri Radha Madan Mohan Temple, Vrindavan · Photograph: Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0"
      >
        <Link className="btn btn--gold" href="/directors-message/">Director’s message <ArrowRight /></Link>
        <Link className="btn btn--light" href="/why-trust-us/">Our commitments</Link>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Our Commitment</p>
            <h2 className="title" data-split>Trust, Transparency, <em>Timeless Design.</em></h2>
            <p className="lead" data-reveal>Every project reflects our commitment to trust, transparency, and timeless design.</p>
            <p className="body" data-reveal>We envision Vrindavan as a place where the warmth of tradition and the ease of contemporary living exist in harmony. Our goal is to develop residences and communities that honour the sanctity of this land while meeting the aspirations of today&rsquo;s homebuyers — thoughtfully located, well built, and designed to stand the test of time.</p>
            <p className="body" data-reveal>We build not just for the present, but as a lasting part of this timeless landscape.</p>
            <Link href="/about/" className="link-arrow" data-reveal>Our Story <ArrowRight size={16} /></Link>
          </div>
          <figure className="split-media">
            <div className="frame frame--parallax" data-clip="side"><Picture name="careers-hero" alt="Two colleagues shaking hands in an office" sizes="(min-width: 1024px) 44vw, 92vw" parallax={8} /><span className="frame-note">Representative image</span></div>
          </figure>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>What We Stand For</p>
              <h2 className="title" data-split>The Values That <em>Lead Us.</em></h2>
            </div>
            <p className="lead" data-reveal>Five principles guide how our leadership and every member of our team work — with each other, and with every family that trusts us.</p>
          </div>
          <ul className="grid grid--3 values-list" data-stagger>
            {values.map((v, i) => (
              <li key={i}>
                <span className="cell-index" aria-hidden>{v.letter}</span>
                <h3 className="cell-title">{v.title}</h3>
                <p className="cell-text">{v.text}</p>
              </li>
            ))}
            <li>
              <span className="cell-index" aria-hidden lang="hi" style={{ fontSize: "2rem" }}>सेवा</span>
              <h3 className="cell-title">Seva &amp; Community</h3>
              <p className="cell-text">Inspired by the spirit of seva, we take part in initiatives that give back to the people, pilgrims and communities of the Braj region.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--parchment section--tight">
        <div className="container split split--top">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Meet the Team</p>
            <h2 className="subtitle" data-reveal>Speak with the people who lead Laadli Group.</h2>
          </div>
          <div className="split-text" data-reveal>
            <p className="body">To speak with our leadership team about a home, a partnership or an investment, write to us and we will arrange a conversation at our Vrindavan or Noida office.</p>
            <div className="btn-row">
              <Link href="/contact/" className="btn btn--ink">Contact Us <ArrowRight size={16} /></Link>
              <Link href="/careers/" className="btn btn--outline">Join the Team</Link>
            </div>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
