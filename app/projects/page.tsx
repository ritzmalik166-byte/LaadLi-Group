import type { Metadata } from "next";
import { DeliveredProjects } from "@/components/ProjectDirectory";
import PageHero from "@/components/PageHero";
import ProjectBrowser from "@/components/ProjectBrowser";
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
        title={<>Our <em>communities</em></>}
        lead="Explore plots and apartments in Vrindavan and Khatu Shyam Ji, or look back at developments delivered by Laadli Group."
        crumbs={[{ label: "Our Projects" }]}
        note="Artist's impression"
      >
        <a className="btn btn--gold" href="#collection">Browse projects</a>
        <a className="btn btn--light" href="#delivered">Delivered projects</a>
      </PageHero>
      <section className="section section--parchment" id="collection">
        <div className="container">
          <ProjectBrowser projects={projects.map(({ detail, ...summary }) => summary)} />
          <p className="note" data-reveal>Images are artistic renderings for representation only. Plot sizes, layouts and amenities are indicative; please verify all details with our sales team.</p>
        </div>
      </section>
      <DeliveredProjects />
      <Closing title={<>Find the Home That Is <em>Meant for You.</em></>} text="Speak to our sales team for current availability, pricing and a guided visit to any Laadli community." />
    </>
  );
}
