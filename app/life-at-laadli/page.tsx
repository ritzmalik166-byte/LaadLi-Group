import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import Closing from "@/components/Closing";
import Testimonials from "@/components/Testimonials";
import { amenities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Life at Laadli — Amenities & Lifestyle",
  description: "Gaushala, meditation center, mini golf course, resort, open gym and swimming pool — the shared spaces that shape everyday life in Laadli Group communities.",
  alternates: { canonical: "/life-at-laadli/" },
};

export default function LifePage() {
  return (
    <>
      <PageHero
        image="amenity-resort"
        alt="A couple walking along a garden pool"
        eyebrow="Beyond Living"
        title={<>Where Every Moment <em>Feels Peaceful.</em></>}
        lead="Life at Laadli is shaped by more than the home itself. Across our communities, shared spaces are planned for wellbeing, togetherness and seva."
        crumbs={[{ label: "Life at Laadli" }]}
        note="Representative image"
        position="50% 35%"
      />

      <section className="section">
        <div className="container center">
          <p className="eyebrow" data-reveal>Crafting Excellence Across Verticals</p>
          <p className="statement" data-fill>Mornings that begin in stillness. Evenings that end <em>together.</em></p>
        </div>
      </section>

      <section className="section section--peacock">
        <div className="container feature-list">
          {amenities.map((a, i) => (
            <article className="feature" key={a.name}>
              <figure>
                <div className="frame" data-clip="center">
                  <Picture name={a.image} alt={a.name} sizes="(min-width: 900px) 40vw, 92vw" />
                  <span className="frame-note">Representative image</span>
                </div>
              </figure>
              <div className="feature-body">
                <p className="feature-index" data-reveal>{String(i + 1).padStart(2, "0")} / {String(amenities.length).padStart(2, "0")}</p>
                <h2 className="title" data-split>{a.name}</h2>
                <p className="lead" data-reveal>{a.line}</p>
              </div>
            </article>
          ))}
          <p className="caption" data-reveal>Amenities vary by project and are shown for representation. Please confirm the facilities planned for each community with our sales team.</p>
        </div>
      </section>

      <section className="section section--rose">
        <div className="container tm-wrap">
          <div>
            <p className="eyebrow" data-reveal>Testimonials</p>
            <h2 className="title" data-split>In the Words of <em>Our Families.</em></h2>
          </div>
          <div data-reveal><Testimonials /></div>
        </div>
      </section>

      <Closing />
    </>
  );
}
