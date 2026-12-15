import PageHero from "./PageHero";
import type { ImageName } from "./Picture";
import { site } from "@/lib/site";

type Props = { title: string; image: ImageName; alt: string; note: string; children: React.ReactNode; about: string };

/** Shared shell for Privacy Policy, Terms and Disclaimer. */
export default function LegalPage({ title, image, alt, note, children, about }: Props) {
  return (
    <>
      <div className="legal-hero">
        <PageHero image={image} alt={alt} eyebrow="Legal" title={title} crumbs={[{ label: title }]} note={note} />
      </div>
      <section className="section">
        <div className="container--narrow prose">
          {children}
          <h2>Contact Us</h2>
          <p>For any questions regarding {about}, please reach out to us:</p>
          <h3>{site.legalName}</h3>
          <p>Address: Near Omaxe Eternity, Omaxe–Chandrodaya Temple Road, Vrindavan, Mathura, Uttar Pradesh – 281121</p>
          <p>Phone: <a href={site.phone.href}>{site.phone.display}</a></p>
        </div>
      </section>
    </>
  );
}
