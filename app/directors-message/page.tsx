import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ArrowRight } from "@/components/Icons";
import { delivered } from "@/lib/projects";

export const metadata = {
  title: "Director’s Message — Shivam Chaudhary",
  description: "Laadli Group director Shivam Chaudhary on the company’s work since 2010 and the responsibility of building in Vrindavan.",
  alternates: { canonical: "/directors-message/" },
};

export default function Director() {
  return (
    <>
      <PageHero image="yamuna-dusk" alt="The Yamuna at Keshi Ghat at dusk"
        note="Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0"
        eyebrow="Shivam Chaudhary" title={<>Director’s <em>message</em></>}
        crumbs={[{label:"Leadership", href:"/leadership/"}, {label:"Director’s message"}]}
        lead="On the responsibility of building in Vrindavan and the families who have placed their trust in Laadli since 2010." />
      <section className="section">
        <article className="container--narrow letter">
          <p className="blessing" lang="hi" data-reveal>राधे राधे</p>
          <h2 className="title" data-split>To our families, partners and <em>well-wishers</em></h2>
          <p data-reveal>When our director, Shivam Chaudhary, looks back on Laadli Group’s beginnings in 2010, he starts with the family choosing a piece of land. What matters to them is the life they hope to build there.</p>
          <p data-reveal>He points to five developments the group has delivered, from {delivered[0].name} to {delivered[4].name}. Their story continues today at <Link href="/projects/laadli-govindvan/">Laadli Govindvan</Link> in Vrindavan and <Link href="/projects/laadli-shyamavan/">Laadli Shyamavan</Link> near Khatu Shyam Ji.</p>
          <blockquote data-reveal>“For us, trust is earned through action.”<cite>Shivam Chaudhary, Director</cite></blockquote>
          <p data-reveal>As Vrindavan grows, his priority is to preserve the quiet and heritage people come here for. For our team, that means paying attention to the layout of a neighbourhood, explaining the paperwork clearly and staying available to owners long after their purchase.</p>
          <p data-reveal>Mr. Chaudhary extends his thanks to every customer, partner and well-wisher who has supported Laadli Group along the way.</p>
          <div className="btn-row">
            <Link href="/projects/#delivered" className="btn btn--ink">Delivered projects <ArrowRight /></Link>
            <Link href="/why-trust-us/" className="btn btn--outline">Our commitments</Link>
          </div>
        </article>
      </section>
    </>
  );
}
