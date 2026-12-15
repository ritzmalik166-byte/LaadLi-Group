import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Disclaimer", description: "Disclaimer for the Laadli Group (Laadli Infra Private Limited) website.", alternates: { canonical: "/disclaimer/" } };

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer" about="this Disclaimer" image="masterplan" alt="A township layout seen from above" note="Artist's impression">
      <p>The information provided on this website by Laadli Group (Laadli Infra Private Limited) is for general informational purposes only. By accessing or using this website, you acknowledge and agree to the terms set out below.</p>
      <h2>Representative Content</h2>
      <p>The contents, information, images, visuals or sketches, computer generated images including landscaping on the website are merely representative images or artistic renderings for general informational purposes only, unless specifically claimed to be an actual photograph. The maps, floor plans and layouts are not drawn to any particular scale and are subject to change without notice. The materials, designs, square footages, fixtures and amenities depicted by artist&rsquo;s or computer rendering are only for illustration and may not necessarily form part of the offer.</p>
      <h2>Not a Legal Offer</h2>
      <p>Nothing contained on this website intends to constitute a legal offer and does not form part of any legally binding agreement or commitment of any nature, nor does any information provided constitute advertising, marketing, booking, selling, an offer for sale or an invitation to purchase, in any manner. This website is for guidance only. The information provided may be changed without notice, and all contents are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis for informational purposes.</p>
      <h2>Project Details &amp; Approvals</h2>
      <p>The information regarding the project(s), including apartments, plots or buildings, project layout, area, amenities, services, terms of sale and other relevant terms, is based on the approved and sanctioned plans and remains subject to modification and change in consonance with relevant laws or on the direction of concerned authorities. Use of this website is solely at the viewer&rsquo;s risk.</p>
      <h2>Viewer&rsquo;s Responsibility</h2>
      <p>By accessing this website, viewers are advised to exercise their own discretion in relying on the information shown and are requested to independently verify all details — including area, amenities, services, terms of sale, schemes, offers and payments — with our sales team, and to take independent professional advice before concluding any decision to buy any unit in our project(s). By using this website or any hyperlinks contained within it, viewers agree to abide by the terms and conditions set out herein without qualification or limitation.</p>
      <h2>Third-Party Links &amp; Jurisdiction</h2>
      <p>Viewers shall be solely responsible for their use of any third-party website managed by such third party. Such links are provided only for the viewer&rsquo;s convenience, and it is up to the viewer to take precautions to ensure that whatever they select is free of viruses, worms, trojan horses and other destructive items. Any dispute regarding the interpretation of information, or arising from the use of or reliance on this website, will be subject to the exclusive jurisdiction of the District Courts at Mathura, Uttar Pradesh.</p>
    </LegalPage>
  );
}
