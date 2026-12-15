import Link from "next/link";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="notfound">
      <div>
        <p className="cta-deva" lang="hi">राधे राधे</p>
        <h1 className="title">This path leads <em>elsewhere.</em></h1>
        <p className="lead" style={{ color: "rgba(248,243,232,.8)" }}>The page you are looking for has moved or no longer exists.</p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn btn--gold">Return Home <ArrowRight size={16} /></Link>
          <Link href="/projects/" className="btn btn--light">Our Projects</Link>
        </div>
      </div>
    </section>
  );
}
