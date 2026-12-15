import Link from "next/link";
import Picture from "@/components/Picture";
import Hero from "@/components/Hero";
import SceneNav from "@/components/SceneNav";
import ProjectRow from "@/components/ProjectRow";
import Amenities from "@/components/Amenities";
import Testimonials from "@/components/Testimonials";
import FilmWindow from "@/components/FilmWindow";
import Closing from "@/components/Closing";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { stats } from "@/lib/site";
import { projects } from "@/lib/projects";
import { places, stories, values } from "@/lib/content";

const braj = ["राधे राधे", "Vrindavan", "Barsana", "Govardhan", "Yamuna", "Braj Bhoomi", "Kadamba", "Seva"];

export default function HomePage() {
  return (
    <>
      <Hero />
      <SceneNav />

      {/* ── I. Philosophy ── */}
      <section className="section philosophy" id="philosophy">
        <div className="container">
          <p className="eyebrow" data-reveal>More Than Just Homes</p>
          <p className="statement statement--xl" data-fill>
            At Laadli Group, we create more than real estate — we create meaningful spaces where <em>devotion, comfort</em> and modern living come together.
          </p>
        </div>
        <div className="container philosophy-grid">
          <div className="philosophy-text">
            <h2 className="title" data-split>Rooted in Devotion. <em>Built with Purpose.</em></h2>
            <p className="body" data-reveal>With thoughtfully planned developments in Vrindavan, our vision is to deliver lifestyle-focused communities that offer peace, connectivity, quality, and long-term value. Every project reflects our commitment to trust, transparency, and timeless design.</p>
            <p className="body" data-reveal>Laadli Group is built on the belief that a home is not just a place to live — it is a place to belong.</p>
            <Link href="/about/" className="link-arrow" data-reveal>Our Story <ArrowRight size={16} /></Link>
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

      <div className="braj-band" aria-hidden>
        <div className="braj-track">
          {[0, 1].map((k) => (
            <span key={k}>{braj.map((w) => (<b key={w} lang={/[ऀ-ॿ]/.test(w) ? "hi" : undefined}>{w}</b>))}</span>
          ))}
        </div>
      </div>

      {/* ── II. Vrindavan ── */}
      <section className="section--night vr" id="vrindavan">
        <div className="vr-pin" data-hscroll>
          <div className="vr-track" data-hscroll-track>
            <div className="vr-intro">
              <p className="eyebrow" data-reveal>The Divine Connection</p>
              <h2 className="title" data-split>Not Just a Destination. <em>A Divine Feeling.</em></h2>
              <p className="lead" data-reveal>Vrindavan holds a special place in the hearts of millions — a land woven into the story of Shri Krishna and a destination of enduring devotion. To live here is to live close to the culture, faith, and serenity that define it.</p>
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
          <p className="eyebrow">From the Laadli Govindvan Film</p>
          <h2 className="title">A Grove Named After <em>Govardhan.</em></h2>
          <p className="lead">Lotus ponds, lamp-lit pavilions and peacocks at the water&rsquo;s edge — a first look at the life planned within Laadli Govindvan.</p>
          <div className="btn-row">
            <Link href="/projects/laadli-govindvan/" className="btn btn--gold">Explore Laadli Govindvan <ArrowRight size={16} /></Link>
          </div>
          <p className="caption">Film still · Artist&rsquo;s impression</p>
        </div>
      </section>

      {/* ── IV. Projects ── */}
      <section className="section section--parchment" id="projects">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Our Projects</p>
              <h2 className="title" data-split>Divine Spaces, <em>Thoughtfully Created.</em></h2>
            </div>
            <p className="lead" data-reveal>Gated communities and residences in Vrindavan and Khatu Shyam, each planned around security, open greens and nearness to the places that matter most.</p>
          </div>
          <div className="proj-list" data-stack>
            {projects.map((p, i) => (<ProjectRow key={p.slug} project={p} index={i} total={projects.length} />))}
          </div>
          <div className="section-foot" data-reveal>
            <Link href="/projects/" className="btn btn--outline">View All Projects <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ── V. Amenities ── */}
      <section className="section section--peacock" id="amenities">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow" data-reveal>Beyond Living</p>
              <h2 className="title" data-split>Where Every Moment <em>Feels Peaceful.</em></h2>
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
            <div className="frame frame--arch" data-clip="arch" data-tilt>
              <Picture name="radha-krishna-kadamba" alt="Shri Krishna playing the flute with Shri Radha beside him in a sunlit grove" sizes="(min-width: 1024px) 34vw, 80vw" />
            </div>
            <figcaption className="caption">Devotional artwork.</figcaption>
          </figure>
          <div className="story-text">
            <p className="eyebrow" data-reveal>Our Story &amp; Leadership</p>
            <h2 className="title" data-split>A Vision Inspired by <em>Something Greater.</em></h2>
            <p className="lead" data-reveal>We envision Vrindavan as a place where the warmth of tradition and the ease of contemporary living exist in harmony.</p>
            <p className="body" data-reveal>&ldquo;Where Dreams Come Home&rdquo; is more than a tagline — it is our commitment. We believe a home is a sanctuary, a place of peace and permanence. Every project is guided by attention to detail, quality of construction, and a deep respect for the devotional spirit of Vrindavan.</p>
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
            <p className="eyebrow" data-reveal>Testimonials</p>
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
              <p className="eyebrow" data-reveal>Latest Stories</p>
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
