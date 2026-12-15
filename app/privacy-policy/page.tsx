import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Laadli Group (Laadli Infra Private Limited) collects, uses and protects your personal information.", alternates: { canonical: "/privacy-policy/" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" about="this Privacy Policy" image="yamuna-dusk" alt="The Yamuna at dusk" note="The Yamuna at Keshi Ghat, Vrindavan · Photograph: Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0">
      <p>At Laadli Group (Laadli Infra Private Limited — &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), we respect your privacy. This policy explains how we collect, use, and protect the personal information you share when you visit our website or engage with our real estate services in Vrindavan. By using our website or submitting your details, you consent to the practices described below.</p>
      <h2>Information We Collect</h2>
      <p>We may collect the following information when you interact with us:</p>
      <ul>
        <li>Your name, contact number, email, and address.</li>
        <li>Details you share through enquiry forms, callback requests, or site-visit bookings.</li>
        <li>Your preferences, such as budget, configuration, and project of interest.</li>
        <li>Technical data such as IP address, browser type, and website usage collected via cookies.</li>
      </ul>
      <h2>How We Use Your Information</h2>
      <p>We use your information to respond to enquiries, share project details, schedule site visits, process bookings, send updates you have opted into, improve our website, and meet our legal obligations.</p>
      <h2>Cookies</h2>
      <p>Our website uses cookies to improve your experience, remember your preferences, and understand how visitors engage with our content. You can control or disable cookies through your browser settings, though some features may not work as intended.</p>
      <h2>Sharing Your Information</h2>
      <p>We do not sell or rent your personal information. We may share it with trusted service providers, authorised channel partners assisting with your enquiry, or legal authorities where required by law.</p>
      <h2>Data Security &amp; Retention</h2>
      <p>We take reasonable measures to protect your information from unauthorised access or misuse, and retain it only for as long as necessary to serve you and meet our legal obligations. However, no method of online transmission is completely secure.</p>
      <h2>Your Rights</h2>
      <p>You may request access to, correction of, or deletion of your personal information, and withdraw consent to marketing communications at any time, subject to applicable law. To do so, please contact us using the details below.</p>
      <h2>Changes to This Policy</h2>
      <p>We may update this policy from time to time. Any changes will be posted on this page with a revised &ldquo;Last updated&rdquo; date, so we encourage you to review it periodically.</p>
    </LegalPage>
  );
}
