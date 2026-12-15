import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import Closing from "@/components/Closing";
import { ArrowRight } from "@/components/Icons";
import { places } from "@/lib/content";

export const metadata: Metadata = {
  title: "Vrindavan — The Land of Shri Radha Krishna",
  description: "Shri Banke Bihari Ji, Prem Mandir, the Yamuna at Keshi Ghat, Shri Krishna Janmasthan, Barsana and Govardhan — the sacred geography around every Laadli home.",
  alternates: { canonical: "/vrindavan/" },
};

export default function VrindavanPage() {
  return (
    <>
      <PageHero
        image="vishram-ghat"
        alt="Boats and lamps at Vishram Ghat on the Yamuna in Mathura at blue hour"
        eyebrow="The Divine Connection"
        title={<>Not Just a Destination. <em>A Divine Feeling.</em></>}
        lead="Vrindavan holds a special place in the hearts of millions — a land woven into the story of Shri Krishna and a destination of enduring devotion."
        crumbs={[{ label: "Vrindavan" }]}
        note="Vishram Ghat, Mathura · Photograph: Umang108 / Wikimedia Commons, CC BY-SA 4.0"
      />

      <section className="section">
        <div className="container split">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Braj Bhoomi</p>
            <h2 className="title" data-split>A Land Remembered in <em>Every Lane.</em></h2>
            <p className="lead" data-reveal>Here the day is kept by temple bells. Garlands are strung at dawn, the Yamuna is honoured with lamps at dusk, and the greeting on every street is the same two words.</p>
            <p className="deva" lang="hi" data-reveal>राधे राधे</p>
            <p className="body" data-reveal>Owning a home here is both a personal milestone and a connection to something greater. Laadli Group is proud to build in this sacred geography, creating homes that let residents live close to the culture, faith, and serenity that define it.</p>
          </div>
          <figure className="split-media split-media--wide">
            <div className="frame" data-clip="side"><Picture name="garlands" alt="Marigold and rose garlands laid out for sale outside Banke Bihari Temple" sizes="(min-width: 1024px) 44vw, 92vw" /></div>
            <figcaption className="caption">Garlands for darshan, outside Banke Bihari Temple, Vrindavan. Photograph: Ekabhishek / Wikimedia Commons, CC BY-SA 3.0</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--night">
        <div className="container feature-list">
          {places.map((p, i) => (
            <article className="feature feature--land" key={p.name}>
              <figure>
                <div className="frame" data-clip="center"><Picture name={p.image} alt={`${p.name}, ${p.where}`} sizes="(min-width: 900px) 56vw, 92vw" /></div>
                <figcaption className="caption">Photograph: {p.credit}</figcaption>
              </figure>
              <div className="feature-body">
                <p className="feature-index" data-reveal>{String(i + 1).padStart(2, "0")} · {p.where}</p>
                <h2 className="title" data-split>{p.name}</h2>
                <p className="lead" data-reveal>{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--parchment">
        <div className="container split split--flip">
          <figure className="split-media split-media--wide">
            <div className="frame" data-clip="side"><Picture name="kusum-sarovar-pavilion" alt="A sandstone pavilion at Kusum Sarovar" sizes="(min-width: 1024px) 44vw, 92vw" /></div>
            <figcaption className="caption">Kusum Sarovar, Mathura district. Photograph: Aman.arch / Wikimedia Commons, CC BY-SA 4.0</figcaption>
          </figure>
          <div className="split-text">
            <p className="eyebrow" data-reveal>Living Here</p>
            <h2 className="title" data-split>Close to All That <em>Matters.</em></h2>
            <p className="lead" data-reveal>Laadli Govindvan is minutes from the Banke Bihari and ISKCON temple precincts, close to the Parikrama Marg, with convenient access from the Yamuna Expressway towards Mathura.</p>
            <Link href="/projects/" className="link-arrow" data-reveal>Explore Our Projects <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <Closing image="yamuna-dusk" />
    </>
  );
}
