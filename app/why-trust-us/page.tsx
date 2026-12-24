import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ArrowRight } from "@/components/Icons";
import { DeliveredProjects } from "@/components/ProjectDirectory";

export const metadata = {
  title: "Why Customers Trust Us",
  description: "Six commitments from Laadli Group, our delivered communities and questions to bring along on a site visit.",
  alternates: { canonical: "/why-trust-us/" },
};

const commitments = [
  ["Delivery", "Look back at our delivered projects and ask us about the current stage of work on the site you’re considering."],
  ["Quality", "Walk the site with us to see the roads, landscaping and infrastructure. We’ll explain what is complete and what is planned."],
  ["Location", "Trace the route from the entrance to the places you visit often. Your own journey is the best way to judge the distance."],
  ["Long-term use", "Tell us how your family plans to use the property. We’ll help you compare layouts and ask about ongoing costs."],
  ["Clear documents", "Request the latest plans, available approvals and a written price breakdown before making a decision."],
  ["Continued support", "Reach the Vrindavan or Noida office with questions before a visit, during a purchase or after handover."],
];

export default function Trust() {
  return (
    <>
      <PageHero image="gv-family-walk" alt="A family walking together" note="Representative image"
        eyebrow="Our commitments" title={<>Why families <em>trust us</em></>}
        crumbs={[{label:"Our story", href:"/about/"}, {label:"Why trust us"}]}
        lead="A good site visit should give you time to walk the grounds, ask questions and decide what feels right for your family.">
        <Link className="btn btn--gold" href="/contact/#viewing">Plan a visit <ArrowRight /></Link>
      </PageHero>
      <section className="section section--parchment">
        <div className="container">
          <div className="section-head"><h2 className="title" data-split>What you can <em>ask us</em></h2></div>
          <ol className="grid grid--3" data-stagger>
            {commitments.map(([title,text],i) => <li key={title}>
              <span className="cell-index">0{i+1}</span>
              <h3 className="cell-title">{title}</h3>
              <p className="cell-text">{text}</p>
            </li>)}
          </ol>
        </div>
      </section>
      <DeliveredProjects />
    </>
  );
}
