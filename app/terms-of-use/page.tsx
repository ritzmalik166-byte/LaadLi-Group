import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms of Use for the Laadli Group (Laadli Infra Private Limited) website.", alternates: { canonical: "/terms-of-use/" } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" about="these Terms of Use" image="signing" alt="A hand signing a document" note="Representative image">
      <p>Welcome to the website of Laadli Group (Laadli Infra Private Limited). By accessing or using this website, you agree to be bound by these Terms of Use. If you do not agree with any part of these terms, please discontinue use of the website.</p>
      <h2>Use of the Website</h2>
      <p>This website is intended to provide general information about Laadli Group and its projects. You agree to use it only for lawful purposes and in a manner that does not infringe the rights of, or restrict or inhibit the use and enjoyment of, this website by any third party.</p>
      <h2>Information Accuracy</h2>
      <p>While we make every effort to keep the information on this website accurate and up to date, all content, including images, plans, layouts, specifications and pricing, is indicative and provided for general guidance only. It may be changed or updated at any time without prior notice and does not constitute a binding offer. Please verify all details with our team before making any decision.</p>
      <h2>Intellectual Property</h2>
      <p>All content on this website — including text, graphics, logos, images, and design — is the property of Laadli Group or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or use any content without our prior written permission.</p>
      <h2>Limitation of Liability</h2>
      <p>Laadli Group shall not be liable for any direct, indirect, or consequential loss or damage arising from the use of, or reliance on, this website or its content. Your use of the website is entirely at your own risk, and all content is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.</p>
      <h2>Third-Party Links</h2>
      <p>This website may contain links to third-party websites. Such links are provided solely for your convenience. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.</p>
      <h2>Governing Law</h2>
      <p>These Terms of Use are governed by the laws of India. Any dispute arising out of or in connection with your use of this website shall be subject to the exclusive jurisdiction of the District Courts at Mathura, Uttar Pradesh.</p>
    </LegalPage>
  );
}
