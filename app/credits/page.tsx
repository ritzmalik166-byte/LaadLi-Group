import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Picture, { type ImageName } from "@/components/Picture";
import { licenseUrls, photoCredits } from "@/lib/credits";

export const metadata: Metadata = { title: "Image Credits", description: "Credits and licences for the photographs and artwork used on the Laadli Group website.", alternates: { canonical: "/credits/" } };

export default function CreditsPage() {
  return (
    <>
      <div className="legal-hero">
        <PageHero image="kusum-sarovar-chhatris" alt="Sandstone pavilions at Kusum Sarovar" eyebrow="Acknowledgements" title="Image Credits" crumbs={[{ label: "Image Credits" }]} note="Kusum Sarovar, Govardhan · Photograph: Ashishsharmaaa / Wikimedia Commons, CC BY-SA 4.0" />
      </div>
      <section className="section">
        <div className="container--narrow prose">
          <p>We are grateful to the photographers whose work helps us share the beauty of Braj. The photographs below are used under Creative Commons licences; some have been cropped or resized.</p>
          <h2>Photographs of Vrindavan, Mathura, Barsana &amp; Govardhan</h2>
          <div className="table-wrap">
            <table className="credits">
              <thead><tr><th scope="col"><span className="sr-only">Preview</span></th><th scope="col">Photograph</th><th scope="col">Photographer</th><th scope="col">Licence</th></tr></thead>
              <tbody>
                {photoCredits.map((c) => (
                  <tr key={c.image}>
                    <td><Picture name={c.image as ImageName} alt="" sizes="80px" /></td>
                    <td><a href={c.source} target="_blank" rel="noopener noreferrer">{c.title}</a></td>
                    <td>{c.author}, via Wikimedia Commons</td>
                    <td><a href={licenseUrls[c.license]} target="_blank" rel="noopener noreferrer">{c.license}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2>Films &amp; Devotional Artwork</h2>
          <p>The opening film of Shri Krishna playing the flute on the Yamuna, the opening gateway image and the Govindvan pond film are taken from Laadli Group&rsquo;s own Laadli Govindvan film. The film and the images of Shri Radha Krishna on this website are devotional artworks and artistic renderings; they are illustrative and are not photographs or historical records.</p>
          <h2>The Peacock Feather</h2>
          <p>The mor pankh that follows your cursor is a scan of an Indian peafowl feather by <a href="https://commons.wikimedia.org/wiki/File:Pavo_cristatus_feather-scan.jpg" target="_blank" rel="noopener noreferrer">László Szalai (Beyond silence)</a>, released into the public domain via Wikimedia Commons. We removed its background so it can float over the page.</p>
          <h2>Project &amp; Lifestyle Images</h2>
          <p>Project images are artistic renderings, and amenity and lifestyle images are representative, as described in our <a href="/disclaimer/">Disclaimer</a>.</p>
        </div>
      </section>
    </>
  );
}
