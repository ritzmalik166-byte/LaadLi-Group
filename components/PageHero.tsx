import Link from "next/link";
import Picture, { type ImageName } from "./Picture";

type Props = {
  image: ImageName;
  alt: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  crumbs?: { label: string; href?: string }[];
  note?: string;
  position?: string;
  children?: React.ReactNode;
};

/**
 * Inner-page opening: an editorial panel in Yamuna blue beside the
 * photograph, which is set in a tall temple-arch window.
 */
export default function PageHero({ image, alt, eyebrow, title, lead, crumbs, note, position = "50% 50%", children }: Props) {
  return (
    <header className="page-hero">
      <div className="page-hero-grid container">
        <div className="page-hero-content">
          {crumbs && (
            <nav className="crumbs" aria-label="Breadcrumb" data-hero-fade>
              <ol>
                <li><Link href="/">Home</Link></li>
                {crumbs.map((c) => (<li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>))}
              </ol>
            </nav>
          )}
          <p className="eyebrow" data-hero-fade>{eyebrow}</p>
          <h1 className="display page-hero-title" data-hero-title>{title}</h1>
          {lead && <p className="page-hero-lead" data-hero-fade>{lead}</p>}
          {children && <div className="btn-row page-hero-actions" data-hero-fade>{children}</div>}
        </div>
        <figure className="page-hero-figure">
          <div className="page-hero-arch">
            <div className="page-hero-media" data-hero-image>
              <Picture name={image} alt={alt} priority sizes="(min-width: 900px) 46vw, 92vw" style={{ objectPosition: position }} />
            </div>
          </div>
          {note && <figcaption className="page-hero-note">{note}</figcaption>}
        </figure>
      </div>
      <span className="page-hero-feather" aria-hidden />
    </header>
  );
}
