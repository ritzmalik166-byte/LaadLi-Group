import type { Metadata } from "next";
import Link from "next/link";
import Picture from "@/components/Picture";
import Careers from "@/components/Careers";
import { CoreValues, CopyLine, DifferencePanels, ImpactTabs } from "@/components/CareersParts";
import { ArrowRight, ArrowUpRight, Pin } from "@/components/Icons";
import { jobs, values } from "@/lib/content";
import { site } from "@/lib/site";
import "../projects/project.css";
import "./careers.css";

export const metadata: Metadata = {
  title: "Careers — Building Careers with Devotion & Excellence",
  description: "Join Laadli Group. Explore current openings in sales and marketing across Vrindavan and Noida, and apply to our HR team.",
  alternates: { canonical: "/careers/" },
};

// Text from laadligroup.com/careers.html
const difference = [
  { title: "A culture of recognition, involvement & reward", text: "Your work is seen, celebrated and rewarded — and you’re involved in the projects that matter." },
  { title: "Competitive compensation & performance-driven benefits", text: "Fair pay and incentives that grow with the value you create for our customers." },
  { title: "Learning-oriented career growth", text: "Mentoring from experienced leaders and room to grow as Laadli expands across Vrindavan and Noida." },
];
const impact = [
  { tag: "Community", title: "Building Vrindavan’s Future", text: "Every project creates local jobs, supports regional businesses and adds thoughtfully planned spaces to a city of deep spiritual heritage." },
  { tag: "Giving Back", title: "Seva & Community", text: "Inspired by the spirit of seva, we take part in initiatives that give back to the people, pilgrims and communities of the Braj region." },
  { tag: "Our People", title: "Wellness & Safety", text: "From our offices to our construction sites, the health and safety of our people come first — supported by safe practices and a caring work environment." },
];

export default function CareersPage() {
  const { corporate, noida } = site.offices;
  return (
    <div className="cr">
      {/* Opening: headline over the picture, openings count as a live badge */}
      <header className="cr-open">
        <div className="cr-open-media"><Picture name="careers-hero-ref" alt="Careers at Laadli Group" sizes="100vw" priority /></div>
        <div className="container cr-open-inner">
          <nav className="pj-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Careers</span></nav>
          <h1>Building Careers with <em>Devotion &amp; Excellence.</em></h1>
          <div className="cr-open-row">
            <a href="#openings" className="cr-badge"><span className="pj-dot" />{jobs.length} open roles · Vrindavan &amp; Noida <ArrowRight size={16} /></a>
            <a href="#hr" className="btn btn--light">Reach HR</a>
          </div>
        </div>
      </header>

      {/* Values */}
      <section className="cr-sec">
        <div className="container cr-values">
          <div>
            <p className="pj-kicker">Our Values</p>
            <h2 className="pj-h2">We Run on <em>C·O·R·E.</em></h2>
            <p className="pj-intro">Four values guide how we treat every family, every colleague and every promise. Pick a letter.</p>
          </div>
          <CoreValues values={values} />
        </div>
      </section>

      {/* Join */}
      <section className="cr-sec cr-sec--parchment">
        <div className="container cr-join">
          <p className="pj-kicker">Join Laadli Group</p>
          <p className="cr-join-text">As a growing developer in the land of Shri Krishna, we welcome talented people who share our values of <em>mutual respect, personal growth</em> and <em>rewarding achievement.</em> Our positive work culture supports every team member in a secure, engaging environment.</p>
          <a href="#openings" className="btn btn--ink">Current Openings <ArrowRight size={16} /></a>
        </div>
      </section>

      {/* Difference */}
      <section className="cr-sec cr-sec--night">
        <div className="container">
          <div className="pj-head pj-head--split">
            <div>
              <p className="pj-kicker">Why Laadli</p>
              <h2 className="pj-h2">The Laadli <em>Difference.</em></h2>
            </div>
            <p className="pj-intro">At Laadli, find more than just a job. Our supportive work culture encourages growth and empowerment. Discover what makes us a great place to build your career.</p>
          </div>
          <DifferencePanels items={difference} />
        </div>
      </section>

      {/* Impact */}
      <section className="cr-sec">
        <div className="container cr-impact">
          <div>
            <p className="pj-kicker">Beyond Business</p>
            <h2 className="pj-h2">Making an <em>Impact.</em></h2>
            <p className="pj-intro">Our work reaches beyond the projects we build — into the city we love, the communities around us and the wellbeing of every person on our team.</p>
          </div>
          <ImpactTabs items={impact} />
        </div>
      </section>

      {/* Openings */}
      <section className="cr-sec cr-sec--parchment" id="openings">
        <div className="container">
          <div className="pj-head pj-head--split">
            <div>
              <p className="pj-kicker">Opportunities</p>
              <h2 className="pj-h2">Current <em>Openings.</em></h2>
            </div>
            <p className="pj-intro">Explore open roles across our teams. Click a role to see the details and apply.</p>
          </div>
          <Careers />
        </div>
      </section>

      {/* HR */}
      <section className="cr-sec cr-sec--night" id="hr">
        <div className="container">
          <div className="pj-head">
            <p className="pj-kicker">Get in Touch</p>
            <h2 className="pj-h2">Reach Our <em>HR Team.</em></h2>
          </div>
          <div className="cr-hr">
            <div className="cr-hr-desk">
              <h3>Careers Desk</h3>
              <CopyLine label="Email" value={site.email.hr} href={`mailto:${site.email.hr}`} />
              <CopyLine label="HR Phone" value={site.hrPhone.display} href={site.hrPhone.href} />
            </div>
            {[corporate, noida].map((o) => (
              <a key={o.title} href={o.map} target="_blank" rel="noopener noreferrer" className="cr-hr-office">
                <Pin size={20} />
                <h3>{o.title}</h3>
                <address>{o.lines.join(" ")}</address>
                <span>View on Map <ArrowUpRight size={15} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
