"use client";

import { useState } from "react";
import Link from "next/link";
import { Chevron } from "./Icons";

/** The site-wide disclaimer, carried over verbatim from the existing homepage. */
export default function Disclaimer() {
  const [open, setOpen] = useState(false);
  return (
    <section className={`disclaimer${open ? " is-open" : ""}`} aria-labelledby="disclaimer-title">
      <div className="container">
        <h2 id="disclaimer-title">Disclaimer</h2>
        <div className="disclaimer-body" id="disclaimer-body">
          <p>The contents, information, images, visuals or sketches, computer generated images including landscaping on the website are merely representative images or artistic renderings for general informational purposes only, unless specifically claimed to be actual photograph. The maps/floor plans/layouts are not drawn to any particular scale, and are subject to change without notice. The materials, designs, square footages, fixtures and amenities depicted by artist&rsquo;s or computer rendering are only for illustration and not necessarily be part of the offer.</p>
          <p>Nothing contained on the website intends to constitute a legal offer and does not form part of any legally binding agreement and/or commitment of any nature, nor does any information provided on the website constitute advertising, marketing, booking, selling or an offer for sale or invitation to purchase, in any manner. This Website is for guidance only. The information provided may be changed without any notice. The Website and all its contents are provided on &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis and is intended for informational purposes only.</p>
          <p>The information regarding the project(s) including apartments, plot or building, and project layout, area, amenities, services, terms of sale and other relevant terms, are based on the approved and sanctioned plans and subject to any modification and change in consonance with relevant laws or on direction of concerned authorities. The use of the Website is solely at viewer&rsquo;s risk.</p>
          <p>By using and/or accessing this Website, viewers are advised to exercise their own discretion in relying on the information shown/provided and are requested to verify all the details including area, amenities, services, terms of sales, schemes, offers and payments and other relevant terms independently from our sales team and have thorough understanding of the sale / offers and take independent appropriate advice prior to concluding any decision for buying any Unit(s) in our Project(s). By using or accessing this Website and/or the hyperlinks embedded/mentioned in the Website, viewers agree to abide by the terms and conditions, as set forth herein and as contained in the Website without any qualification or limitation.</p>
          <p>Viewers shall be solely responsible for use of any third party website, which is being managed by such Third Party. Such links are being provided only for viewer&rsquo;s convenience and it is up to the viewers to take precautions to ensure that whatever viewers select for their use is free of such items as viruses, worms, trojan horses and other items of a destructive nature. Dispute with regard to the interpretation of information or arising from use or reliance of this Website will be subject to the exclusive jurisdiction of the District Courts at Mathura, Uttar Pradesh. <Link href="/disclaimer/">Read the full disclaimer</Link>.</p>
        </div>
        <button type="button" className="disclaimer-toggle" aria-expanded={open} aria-controls="disclaimer-body" onClick={() => setOpen((o) => !o)}>
          {open ? "Read Less" : "Read More"} <Chevron size={14} />
        </button>
      </div>
    </section>
  );
}
