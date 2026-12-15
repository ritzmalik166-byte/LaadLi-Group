import Link from "next/link";
import Picture from "./Picture";
import { EnquireButton } from "./Enquiry";
import { ArrowRight } from "./Icons";
import type { Project } from "@/lib/projects";

/**
 * One project as a card in the stacking sequence: the render on one side,
 * its particulars on the other. Cards pin in turn as you scroll (see
 * data-stack in Motion), each new one sliding over the last.
 */
export default function ProjectRow({ project, index, total }: { project: Project; index: number; total?: number }) {
  const href = project.detail ? `/projects/${project.slug}/` : null;
  const media = (
    <>
      <Picture name={project.image} alt={`${project.name} — ${project.category}, ${project.location}`} sizes="(min-width: 1024px) 58vw, 92vw" />
      <span className="frame-note">Artist&rsquo;s impression</span>
      {project.status && <span className="proj-status">{project.status}</span>}
    </>
  );
  return (
    <article className="proj" id={project.slug} style={{ "--n": index } as React.CSSProperties}>
      <div className="proj-card">
        {href ? (
          <Link href={href} className="proj-media" aria-label={`Explore ${project.name}`} tabIndex={-1} data-cursor="hover">{media}</Link>
        ) : (
          <div className="proj-media">{media}</div>
        )}
        <div className="proj-body">
          <p className="proj-index">
            <span className="proj-num">{String(index + 1).padStart(2, "0")}</span>
            {total ? <span className="proj-of">/ {String(total).padStart(2, "0")}</span> : null}
            <span className="proj-cat">{project.category}</span>
          </p>
          {project.devanagari && <p className="proj-deva" lang="hi">{project.devanagari}</p>}
          <h3 className="proj-name">{project.name}</h3>
          <p className="proj-location">{project.location}</p>
          <p className="proj-summary">{project.summary}</p>
          <ul className="proj-facts">
            {project.facts.map((f) => (<li key={f}>{f}</li>))}
          </ul>
          {href ? (
            <Link href={href} className="link-arrow">Explore Project <ArrowRight size={16} /></Link>
          ) : (
            <EnquireButton project={project.name} className="link-arrow">{project.status ? "Register Interest" : "Enquire Now"} <ArrowRight size={16} /></EnquireButton>
          )}
        </div>
      </div>
    </article>
  );
}
