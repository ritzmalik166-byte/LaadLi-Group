import Link from "next/link";
import Picture from "./Picture";
import { ArrowUpRight } from "./Icons";
import { projects, delivered } from "@/lib/projects";

export function DeliveredProjects() {
  return (
    <section className="section section--tight" id="delivered">
      <div className="container archive">
        <div>
          <p className="eyebrow" data-reveal>Our track record</p>
          <h2 className="title" data-split>Delivered <em>projects</em></h2>
        </div>
        <div className="archive-links" data-stagger>
          {delivered.map(({slug,name}) => (
            <Link key={slug} href={`/projects/${slug}/`}>{name}<ArrowUpRight size={22}/></Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProjectDirectory() {
  return (
    <section className="section directory" id="projects">
      <div className="container">
        <div className="directory-head">
          <div>
            <p className="eyebrow" data-reveal>Our projects</p>
            <h2 className="title" data-split>Find your <em>home</em></h2>
          </div>
          <Link href="/projects/" className="link-arrow">All projects <ArrowUpRight/></Link>
        </div>
        <div className="directory-grid" data-stagger>
          {projects.map(p => (
            <Link key={p.slug} className="residence" href={`/projects/${p.slug}/`}>
              <div className="frame">
                <Picture name={p.image} alt={p.name + ", artist’s impression"} sizes="(min-width:1100px) 24vw, (min-width:620px) 48vw, 95vw"/>
                {p.status && <span>{p.status}</span>}
              </div>
              <div className="residence-info">
                <span>{p.location.split(",")[0]}</span>
                <h3>{p.name}</h3>
                <p>{p.category}</p>
                <ArrowUpRight size={21}/>
              </div>
            </Link>
          ))}
        </div>
        <div className="directory-foot">
          <p className="caption">Artist&rsquo;s impressions. Contact us for current availability.</p>
          <Link href="/projects/#delivered">Explore delivered projects <ArrowUpRight size={15}/></Link>
        </div>
      </div>
    </section>
  );
}
