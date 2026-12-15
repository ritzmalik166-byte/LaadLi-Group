import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Picture from "@/components/Picture";
import Closing from "@/components/Closing";
import { ArrowRight, ArrowUpRight, Instagram, Facebook, LinkedIn } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "News & Media",
  description: "The latest updates, launches and announcements from across the Laadli Group, with stories on sacred living, real estate and life in Vrindavan.",
  alternates: { canonical: "/news-media/" },
};

const channels = [
  { name: "Instagram", handle: "@laadligroup.in", href: site.social.instagram, Icon: Instagram },
  { name: "Facebook", handle: "laadligroup.in", href: site.social.facebook, Icon: Facebook },
  { name: "LinkedIn", handle: "Laadli Group", href: site.social.linkedin, Icon: LinkedIn },
];

export default function NewsPage() {
  return (
    <>
      <PageHero
        image="media-hub"
        alt="A desk with a camera and printed project photographs, overlooking a residential tower"
        eyebrow="News & Media"
        title={<>What&rsquo;s Happening at <em>Laadli Group.</em></>}
        lead="Your go-to source for the latest updates, launches, and announcements from across the Laadli Group."
        crumbs={[{ label: "News & Media" }]}
        note="Representative image"
      />

      <section className="section" id="media-hub">
        <div className="container split">
          <div className="split-text">
            <p className="eyebrow" data-reveal>Media Hub</p>
            <h2 className="title" data-split>Announcements &amp; <em>Project Launches.</em></h2>
            <p className="lead" data-reveal>Company announcements, project launches and media coverage are shared first on our official channels.</p>
            <p className="body" data-reveal>Laadli Radhavan, our next plotted community in Vrindavan, is coming soon. Follow us for the launch, or ask our team to keep you informed.</p>
            <div className="btn-row" data-reveal>
              <Link href="/projects/#laadli-radhavan" className="btn btn--ink">Laadli Radhavan <ArrowRight size={16} /></Link>
              <a href={`mailto:${site.email.info}?subject=Media%20enquiry`} className="btn btn--outline">Media Enquiries</a>
            </div>
          </div>
          <figure className="split-media split-media--wide">
            <div className="frame" data-clip="side"><Picture name="radhavan" alt="Entrance of Laadli Radhavan, Vrindavan" sizes="(min-width: 1024px) 44vw, 92vw" /><span className="frame-note">Artist&rsquo;s impression · Coming soon</span></div>
          </figure>
        </div>
      </section>

      <section className="section section--parchment section--tight">
        <div className="container">
          <p className="eyebrow" data-reveal>Follow Laadli Group</p>
          <div className="reach" data-stagger style={{ gridTemplateColumns: undefined }}>
            {channels.map(({ name, handle, href, Icon }) => (
              <a href={href} target="_blank" rel="noopener noreferrer" key={name}>
                <Icon size={22} />
                <h3>{name}</h3>
                <p>{handle}</p>
                <small>Open {name} <ArrowUpRight size={13} /></small>
              </a>
            ))}
            <Link href="/careers/">
              <ArrowRight size={22} />
              <h3>Company</h3>
              <p>Careers at Laadli</p>
              <small>Current openings</small>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="blog">
        <div className="container split split--flip">
          <figure className="split-media split-media--wide">
            <div className="frame" data-clip="side"><Picture name="blog" alt="A notebook and laptop on a terrace table at sunset" sizes="(min-width: 1024px) 44vw, 92vw" /><span className="frame-note">Representative image</span></div>
          </figure>
          <div className="split-text">
            <p className="eyebrow" data-reveal>Laadli Blog</p>
            <h2 className="title" data-split>Stories of <em>Sacred Living.</em></h2>
            <p className="lead" data-reveal>Insights, stories, and perspectives on sacred living, real estate, and life in Vrindavan.</p>
            <p className="body" data-reveal>While our journal takes shape, begin with the places that inspire every Laadli home.</p>
            <Link href="/vrindavan/" className="link-arrow" data-reveal>Discover Vrindavan <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
