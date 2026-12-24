import Link from "next/link";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import { ArrowRight } from "@/components/Icons";
import { places } from "@/lib/content";

export const metadata = {
  title: "Shri Radha Rani Ji — The name Laadli",
  description: "A dedication to Shri Radha Rani Ji, from the hilltop temple of Barsana to the ghats of Vrindavan.",
  alternates: { canonical: "/shri-radha/" },
};

export default function Devotion() {
  return (
    <>
      <PageHero image="radha-krishna" alt="Shri Radha and Shri Krishna beside a calf" note="Devotional artwork"
        eyebrow="Our devotion" title={<>Shri Radha <em>Rani Ji</em></>}
        crumbs={[{label:"Shri Radha Rani Ji"}]}
        lead="In Braj, devotees call her Laadli Ji, the beloved daughter of Barsana. With gratitude and folded hands, we take our name from her.">
        <p className="blessing" lang="hi">जय श्री राधे</p>
      </PageHero>
      <section className="section center">
        <div className="container--narrow">
          <p className="eyebrow" data-reveal>A prayer from Laadli</p>
          <h2 className="title" lang="hi" data-reveal>हर आँगन में प्रेम हो,<br/>हर मन में राधे।</h2>
          <p className="lead" style={{margin:"28px auto 0"}} data-reveal>May every courtyard be filled with love, and every heart with the name of Radha.</p>
        </div>
      </section>
      <section className="section section--parchment">
        <div className="container stack">
          {[
            { image:"radharani-temple-barsana", title:"Laadli Ji in Barsana", text:"At the top of the steps in Barsana, devotees arrive with flowers for Shriji. For many families, climbing together, pausing for breath and calling out “Radhe Radhe” are as much a part of the memory as the view from above." },
            { image:"phool-bangla", title:"An offering of flowers", text:"A flower seller threads fragrant blossoms into a garland. Inside the temple, flowers cover an entire pavilion. From a single bud to a phool bangla, each offering carries the affection of the person who made it." },
            { image:"keshi-ghat", title:"Evening on the Yamuna", text:"At Keshi Ghat the last light catches the sandstone steps. Families gather for aarti and lamps glow beside the river. A greeting heard in the morning is also a farewell at the end of the day. Radhe Radhe." },
          ].map(({image,title,text},index) => {
            const place = places.find(p => p.image === image)!;
            return (
              <article className={`split${index === 1 ? " split--flip" : ""}`} key={image}>
                <figure className="split-media split-media--wide">
                  <div className="frame" data-clip="side"><Picture name={place.image} alt={place.name} sizes="(min-width:1024px) 44vw, 90vw" /></div>
                  <figcaption className="caption">{place.name} · {place.credit}</figcaption>
                </figure>
                <div className="split-text">
                  <p className="eyebrow" data-reveal>{place.where}</p>
                  <h2 className="title" data-split>{title}</h2>
                  <p className="lead" data-reveal>{text}</p>
                </div>
              </article>
            );
          })}
          <div className="center"><Link className="link-arrow" href="/vrindavan/">Explore the sacred places of Braj <ArrowRight/></Link></div>
        </div>
      </section>
    </>
  );
}
