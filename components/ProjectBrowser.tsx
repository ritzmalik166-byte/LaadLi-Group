"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import Picture from "./Picture";
import { ArrowRight } from "./Icons";

type Summary = Omit<Project, "detail">;

function city(project: Summary) {
  return project.location.split(",")[0];
}

export default function ProjectBrowser({ projects }: { projects: Summary[] }) {
  const [location, setLocation] = useState("All");
  const locations = ["All", ...new Set(projects.map(city))];
  const visible = projects.filter(p => location === "All" || city(p) === location);

  return (
    <>
      <div className="proj-browser">
        <h2 className="title">Explore by <em>location</em></h2>
        <div className="proj-filters" role="group" aria-label="Filter by location">
          {locations.map(place => (
            <button key={place} type="button" aria-pressed={place === location} onClick={() => setLocation(place)}>
              {place}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
      <div className="proj-list">
        {visible.map(p => (
          <article className="proj-card" key={p.slug} id={p.slug}>
            <Link href={`/projects/${p.slug}/`} className="proj-media" aria-label={`Explore ${p.name}`} tabIndex={-1}>
              <Picture name={p.image} alt={p.name + ", artist’s impression"} sizes="(min-width:830px) 45vw, 92vw" />
              {p.status && <span className="proj-status">{p.status}</span>}
            </Link>
            <div className="proj-body">
              <p className="proj-cat">{p.category}</p>
              <h3 className="proj-name">{p.name}</h3>
              <p className="proj-location">{p.location}</p>
              <p className="proj-summary">{p.summary}</p>
              <ul className="proj-facts">{p.facts.map(f => <li key={f}>{f}</li>)}</ul>
              <Link href={`/projects/${p.slug}/`} className="link-arrow" aria-label={`Explore ${p.name}`}>Explore project <ArrowRight size={16} /></Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
