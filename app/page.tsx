import Link from "next/link";
import Picture from "@/components/Picture";
import Hero from "@/components/Hero";
import ProjectDirectory from "@/components/ProjectDirectory";
import Amenities from "@/components/Amenities";
import Testimonials from "@/components/Testimonials";
import FilmWindow from "@/components/FilmWindow";
import Closing from "@/components/Closing";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { stats } from "@/lib/site";
import { projects } from "@/lib/projects";
import { places, stories, values } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero slides={projects.map(({ slug, name, image, summary, location }) => ({
        slug, name, image, summary, place: location.split(",")[0],
      }))} />
      <ProjectDirectory />

      {/* ── I. Philosophy ── */}
      <section className="section philosophy" id="philosophy">
        <div className="container">
          <p className="eyebrow" data-reveal><span>01</span>Why Laadli</p>
          <p className="statement statement--xl" data-fill>
            In Braj, <em>Laadli</em> is a name of affection for Shri Radha Rani Ji. We carry that name into every home we build.
          </p>
        </div>
        <div className="container philosophy-grid">
          <div className="philosophy-text">
            <h2 className="title" data-split>A welcome that begins with <em>Radhe Radhe.</em></h2>
            <p className="body" data-reveal>In Vrindavan, those two words greet you at a flower stall, on the steps of a ghat and at a neighbour’s door. They are how we welcome families to Laadli.</p>
            <p className="body" data-reveal>Since 2010, we have planned communities around the rhythms of family life, from the walk to morning darshan to a quiet evening together.</p>
            <Link href="/shri-radha/" className="link-arrow" data-reveal>Our devotion <ArrowRight size={16} /></Link>
          </div>
          <div className="philosophy-media">
            <figure className="philosophy-main">
              <div className="frame frame--parallax" data-clip="center">
                <Picture name="township-aerial" alt="Aerial view of a Laadli Group community at dusk, with tree-lined avenues around a central pool" sizes="(min-width: 1024px) 40vw, 92vw" parallax={9} />
                <span className="frame-note">Artist&rsquo;s impression</span>
              </div>
            </figure>
            <figure className="philosophy-detail" data-drift="-18">
              <div className="frame frame--arch" data-clip="arch">
                <Picture name="kadamba" alt="A kadamba tree in flower" sizes="(min-width: 1024px) 16vw, 40vw" />
              </div>
              <figcaption className="caption">Kadamba in bloom — the tree of Krishna&rsquo;s pastimes.</figcaption>
            </figure>
          </div>
        </div>
        <div className="container">
          <dl className="stats" data-stagger>
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <dd><span data-count={s.value}>{s.value.toLocaleString("en-IN")}</span><sup>{s.suffix}</sup></dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── II. Vrindavan ── */}
      <section className="section--night vr" id="vrindavan">
        <div className="vr-pin" data-hscroll>
          <div className="vr-track" data-hscroll-track>
            <div className="vr-intro">
              <p className="eyebrow" data-reveal><span>02</span>The Divine Connection</p>
              <h2 className="title" data-split>The sacred places of <em>Braj.</em></h2>
              <p className="lead" data-reveal>Follow the path from the temples of Vrindavan to the hilltop shrine of Shri Radha Rani Ji in Barsana.</p>
              <Link href="/vrindavan/" className="link-arrow" data-reveal>Discover Vrindavan <ArrowRight size={16} /></Link>
            </div>
            <ol className="vr-cards">
              {places.map((p, i) => (
                <li className="vr-card" key={p.name} data-hcard>
                  <figure>
                    <div className="frame">
                      <Picture name={p.image} alt={`${p.name}, ${p.where}`} sizes="(min-width: 1024px) 36vw, 84vw" />
                    </div>
                    <figcaption>
                      <p className="vr-meta"><span>{String(i + 1).padStart(2, "0")}</span>{p.where}</p>
                      <h3 className="subtitle">{p.name}</h3>
                      <p className="vr-text">{p.text}</p>
                      <p className="caption">Photograph: {p.credit}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          </div>
          <div className="vr-bar" aria-hidden><span data-hscroll-bar /></div>
        </div>
      </section>

      {/* ── III. The Govindvan film ── */}
      <section className="film-feature" id="govindvan-film" data-expand>
        <div className="film-feature-frame" data-expand-frame>
          <FilmWindow className="film-feature-video" src="/video/govindvan-pond.mp4" poster="/video/govindvan-pond-poster.webp" label="A lotus pond with peacocks and lamp-lit pavilions, from the Laadli Govindvan film" />
          <div className="film-feature-shade" aria-hidden />
        </div>
        <div className="film-feature-copy container" data-expand-copy>
          <p className="eyebrow"><span>03</span>The Govindvan Film</p>
          <h2 className="title">A Grove Named After <em>Govardhan.</em></h2>
          <p className="lead">Lotus ponds, lamp-lit pavilions and peacocks at the water&rsquo;s edge — a first look at the life planned within Laadli Govindvan.</p>
          <div className="btn-row">
            <Link href="/projects/laadli-govindvan/" className="btn btn--gold">Explore Laadli Govindvan <ArrowRight size={16} /></Link>
          </div>
          <p className="caption">Film still · Artist&rsquo;s impression</p>
        </div>
      </section>

      {/* ── V. Amenities ── */}
      <section className="section section--peacock" id="amenities">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal><span>04</span>Beyond Living</p>
              <h2 className="title" data-split>Life beyond <em>your doorstep.</em></h2>
            </div>
            <p className="lead" data-reveal>Life at Laadli is shaped by more than the home itself. Across our communities, shared spaces are planned for wellbeing, togetherness and seva.</p>
          </div>
          <Amenities />
          <div className="section-foot" data-reveal>
            <Link href="/life-at-laadli/" className="link-arrow">Life at Laadli <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ── VI. Story & values ── */}
      <section className="section story" id="story">
        <div className="container story-grid">
          <figure className="story-media">
            <div className="frame frame--arch" data-clip="arch">
              <Picture name="radha-krishna" alt="Shri Radha and Shri Krishna with a calf" sizes="(min-width: 1024px) 34vw, 80vw" />
            </div>
            <figcaption className="caption">Devotional artwork.</figcaption>
          </figure>
          <div className="story-text">
            <p className="eyebrow" data-reveal><span>05</span>Our Story &amp; Leadership</p>
            <h2 className="title" data-split>The people behind <em>Laadli.</em></h2>
            <p className="lead" data-reveal>Led by Shivam Chaudhary, our team works from Vrindavan and Noida.</p>
            <p className="body" data-reveal>Meet the people who guide our projects, read our director’s message and see how we support families before and after a visit.</p>
            <div className="btn-row" data-reveal>
              <Link href="/about/" className="btn btn--ink">Our Story <ArrowRight size={16} /></Link>
              <Link href="/leadership/" className="btn btn--outline">Leadership &amp; Values</Link>
            </div>
          </div>
        </div>
        <div className="container">
          <ul className="values" data-letters>
            {values.map((v, i) => (
              <li key={i}>
                <span className="values-letter" data-letter aria-hidden>{v.letter}</span>
                <h3>{v.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── VII. Testimonials ── */}
      <section className="section section--rose" id="testimonials">
        <div className="container tm-wrap">
          <div>
            <p className="eyebrow" data-reveal><span>06</span>Testimonials</p>
            <h2 className="title" data-split>In the Words of <em>Our Families.</em></h2>
          </div>
          <div data-reveal><Testimonials /></div>
        </div>
      </section>

      {/* ── VIII. Stories ── */}
      <section className="section" id="stories">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal><span>07</span>Latest Stories</p>
              <h2 className="title" data-split>What&rsquo;s Happening at <em>Laadli Group.</em></h2>
            </div>
            <Link href="/news-media/" className="link-arrow" data-reveal>News &amp; Media <ArrowRight size={16} /></Link>
          </div>
          <div className="story-cards" data-stagger>
            {stories.map((s) => (
              <Link href={s.href} className="story-card" key={s.title}>
                <div className="frame"><Picture name={s.image} alt="" sizes="(min-width: 900px) 30vw, 92vw" /></div>
                <p className="story-card-tag">{s.tag}</p>
                <h3 className="subtitle">{s.title} <ArrowUpRight size={20} /></h3>
                <p>{s.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Closing
        image="vishram-ghat"
        alt="Boats and lamps at Vishram Ghat on the Yamuna in Mathura at blue hour"
        note="Vishram Ghat, Mathura · Photograph: Umang108 / Wikimedia Commons, CC BY-SA 4.0"
      />
    </>
  );
}
