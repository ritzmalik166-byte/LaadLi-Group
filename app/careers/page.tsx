import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import Careers from "@/components/Careers";
import { ArrowUpRight } from "@/components/Icons";
import { values } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers — Building Careers with Devotion & Excellence",
  description: "Join Laadli Group. Explore current openings in sales and marketing across Vrindavan and Noida, and apply to our HR team.",
  alternates: { canonical: "/careers/" },
};

const difference = [
  { title: "Recognition, Involvement & Reward", text: "Your contribution matters here. We involve our people in meaningful work, celebrate milestones together and make sure great effort is seen, appreciated and rewarded." },
  { title: "Competitive Pay & Performance Benefits", text: "We offer competitive compensation along with performance-driven incentives, so that your growth in role, responsibility and earnings keeps pace with the value you create." },
  { title: "Learning-Led Career Growth", text: "From on-site learning to mentoring by experienced leaders, we invest in skills that last. As Laadli grows across Vrindavan, so do the opportunities for our people." },
];
const impact = [
  { title: "Building Vrindavan's Future", text: "Every project creates local jobs, supports regional businesses and adds thoughtfully planned spaces to a city of deep spiritual heritage." },
  { title: "Seva & Community", text: "Inspired by the spirit of seva, we take part in initiatives that give back to the people, pilgrims and communities of the Braj region." },
  { title: "Wellness & Safety", text: "From our offices to our construction sites, the health and safety of our people come first — supported by safe practices and a caring work environment." },
];

export default function CareersPage() {
  const { corporate, noida } = site.offices;
  return (
    <>
      <PageHero
        image="careers-hero"
        alt="Two colleagues shaking hands in a bright office"
        eyebrow="Careers"
        title={<>Building Careers with <em>Devotion &amp; Excellence.</em></>}
        lead="As a growing developer in the land of Shri Krishna, we welcome talented people who share our values of mutual respect, personal growth and rewarding achievement."
        crumbs={[{ label: "Careers" }]}
        note="Representative image"
        position="50% 30%"
      >
        <a href="#openings" className="btn btn--gold">Current Openings</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Our Values</p>
              <h2 className="title" data-split>What We Stand For, <em>Every Day.</em></h2>
            </div>
            <p className="lead" data-reveal>Our positive work culture supports every team member in a secure, engaging environment.</p>
          </div>
          <ul className="grid grid--3 values-list" data-stagger>
            {values.map((v, i) => (
              <li key={i}><span className="cell-index" aria-hidden>{v.letter}</span><h3 className="cell-title">{v.title}</h3><p className="cell-text">{v.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--parchment">
        <div className="container split">
          <figure className="split-media split-media--wide">
            <div className="frame" data-clip="side"><Picture name="careers-team" alt="A team reviewing plans together at a table" sizes="(min-width: 1024px) 44vw, 92vw" /><span className="frame-note">Representative image</span></div>
          </figure>
          <div className="split-text">
            <p className="eyebrow" data-reveal>Why Laadli</p>
            <h2 className="title" data-split>The Laadli <em>Difference.</em></h2>
            <p className="lead" data-reveal>We believe the best work comes from people who feel trusted and supported. Our culture is collaborative and down-to-earth, with room to take ownership, learn continuously and grow alongside the company.</p>
          </div>
        </div>
        <div className="container" style={{ marginTop: "clamp(48px, 6vw, 88px)" }}>
          <ul className="grid grid--3" data-stagger>
            {difference.map((d, i) => (<li key={d.title}><span className="cell-index">{String(i + 1).padStart(2, "0")}</span><h3 className="cell-title">{d.title}</h3><p className="cell-text">{d.text}</p></li>))}
          </ul>
        </div>
      </section>

      <section className="section section--peacock">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Beyond Business</p>
              <h2 className="title" data-split>Making an <em>Impact.</em></h2>
            </div>
            <p className="lead" data-reveal>Our work reaches beyond the projects we build — into the city we love, the communities around us and the wellbeing of every person on our team.</p>
          </div>
          <ul className="grid grid--3" data-stagger>
            {impact.map((d, i) => (<li key={d.title}><span className="cell-index">{String(i + 1).padStart(2, "0")}</span><h3 className="cell-title">{d.title}</h3><p className="cell-text">{d.text}</p></li>))}
          </ul>
        </div>
      </section>

      <section className="section" id="openings">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Opportunities</p>
              <h2 className="title" data-split>Current <em>Openings.</em></h2>
            </div>
            <p className="lead" data-reveal>Explore open roles across our teams. Select a role to see the details and apply.</p>
          </div>
          <Careers />
        </div>
      </section>

      <section className="section section--midnight">
        <div className="container">
          <p className="eyebrow" data-reveal>Get in Touch</p>
          <h2 className="title" data-split style={{ marginBottom: "clamp(36px, 5vw, 64px)" }}>Reach Our <em>HR Team.</em></h2>
          <div className="offices" data-stagger style={{ gridTemplateColumns: undefined }}>
            <div className="office">
              <h3>Corporate Office</h3>
              <address>Laadli Group Infra Pvt. Ltd.,<br />Near Omaxe Eternity, Vrindavan,<br />Uttar Pradesh – 281121</address>
              <a href={corporate.map} target="_blank" rel="noopener noreferrer" className="link-arrow">View on Map <ArrowUpRight size={16} /></a>
            </div>
            <div className="office">
              <h3>Noida Office</h3>
              <address>{noida.lines.map((l) => (<span key={l}>{l}<br /></span>))}</address>
              <a href={noida.map} target="_blank" rel="noopener noreferrer" className="link-arrow">View on Map <ArrowUpRight size={16} /></a>
            </div>
            <div className="office">
              <h3>Careers Desk</h3>
              <address>Email: <a className="text-link" href={`mailto:${site.email.hr}`}>{site.email.hr}</a><br />HR Phone: <a className="text-link" href={site.hrPhone.href}>{site.hrPhone.display}</a></address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
