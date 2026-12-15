import Link from "next/link";
import Picture, { type ImageName } from "./Picture";
import { EnquireButton } from "./Enquiry";
import { ArrowRight } from "./Icons";

type Props = { title?: React.ReactNode; text?: string; image?: ImageName; alt?: string; note?: string; project?: string };

/** Closing call to action shared by the inner pages. */
export default function Closing({
  title = <>Come, Discover Your Place in the Land of <em>Radha Krishna.</em></>,
  text = "Begin your journey towards a life surrounded by peace, devotion, and thoughtful living.",
  image = "yamuna-dusk",
  alt = "The Yamuna at Keshi Ghat, Vrindavan, at dusk",
  note = "The Yamuna at Keshi Ghat, Vrindavan · Photograph: Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0",
  project,
}: Props) {
  return (
    <section className="cta">
      <div className="cta-media" data-zoom><Picture name={image} alt={alt} sizes="100vw" /></div>
      <div className="container cta-content">
        <p className="cta-deva" lang="hi" data-reveal>राधे राधे</p>
        <img className="cta-feather" src="/brand/mor-pankh-240.webp" alt="" width={185} height={240} aria-hidden data-drift="-30" />
        <h2 className="title" data-split>{title}</h2>
        <p className="lead" data-reveal>{text}</p>
        <div className="btn-row" data-reveal style={{ justifyContent: "center" }}>
          <Link href="/contact/" className="btn btn--gold">Connect With Laadli <ArrowRight size={16} /></Link>
          <EnquireButton project={project} className="btn btn--light">Enquire on WhatsApp</EnquireButton>
        </div>
      </div>
      <p className="hero-note">{note}</p>
    </section>
  );
}
