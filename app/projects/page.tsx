import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectRow from "@/components/ProjectRow";
import Closing from "@/components/Closing";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Explore Laadli Group's projects: Laadli Govindvan and Laadli Radhavan in Vrindavan, Laadli Heights apartments, and Laadli Shyamavan near Khatu Shyam, Rajasthan.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image="masterplan"
        alt="A Laadli Group township seen from above, surrounded by trees"
        eyebrow="Our Projects"
        title={<>Divine Spaces, <em>Thoughtfully Created.</em></>}
        lead="Gated communities and residences in Vrindavan and Khatu Shyam — each planned around security, open greens and nearness to the places that matter most."
        crumbs={[{ label: "Our Projects" }]}
        note="Artist's impression"
      />
      <section className="section section--parchment">
        <div className="container">
          <div className="proj-list" data-stack>
            {projects.map((p, i) => (<ProjectRow key={p.slug} project={p} index={i} total={projects.length} />))}
          </div>
          <p className="note" data-reveal>Images are artistic renderings for representation only. Plot sizes, layouts and amenities are indicative; please verify all details with our sales team.</p>
        </div>
      </section>
      <Closing title={<>Find the Home That Is <em>Meant for You.</em></>} text="Speak to our sales team for current availability, pricing and a guided visit to any Laadli community." />
    </>
  );
}
