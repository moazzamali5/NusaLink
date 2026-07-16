import { motion } from 'framer-motion';

const TermsPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="legal-page-v2">
    <div className="page-header">
      <div className="page-header__kicker">Legal</div>
      <h1 className="page-header__title">Terms of Service</h1>
      <p className="page-header__sub">Effective for the NusaLink Pilot Program · Brunei Darussalam</p>
    </div>

    <p className="legal-meta">Last updated: 2024 · Draft for pilot MVP — review with your legal team before final launch.</p>

    <h2>1. Acceptance of Terms</h2>
    <p>
      By registering on NusaLink, you agree to these Terms of Service. If you do not agree, please do not use the platform.
      These terms apply to all users, including organization representatives, administrators, and visitors.
    </p>

    <h2>2. Account &amp; Verification</h2>
    <p>
      Organizations register with a valid email address. Publication in the directory is conditional on admin review and approval.
      You agree to provide accurate, complete, and current information. Providing false or misleading information may result in
      removal from the platform.
    </p>

    <h2>3. Content &amp; Documents</h2>
    <p>
      Uploaded verification documents are used solely for moderation and eligibility review. You must not upload sensitive
      personal data beyond what is required, or any prohibited, illegal, or harmful material. NusaLink reserves the right to
      remove any content that violates these terms.
    </p>

    <h2>4. Introduction Requests</h2>
    <p>
      Connection requests between organizations are facilitated by NusaLink admins during the pilot phase. NusaLink does not
      guarantee the outcome of any introduction, partnership, or business collaboration. All decisions made between connected
      parties are their own responsibility.
    </p>

    <h2>5. Platform Use</h2>
    <ul>
      <li>You may use NusaLink solely for legitimate business discovery and networking purposes.</li>
      <li>Automated scraping, bulk data extraction, or misuse of the directory is prohibited.</li>
      <li>You may not impersonate another organization or individual on the platform.</li>
      <li>Commercial solicitation unrelated to the platform's purpose is not permitted.</li>
    </ul>

    <h2>6. Intellectual Property</h2>
    <p>
      All platform content, design, and technology are owned by NusaLink. Organization profiles remain the property of the
      respective organizations, but by submitting a profile you grant NusaLink a limited license to display it within the platform.
    </p>

    <h2>7. Limitation of Liability</h2>
    <p>
      NusaLink is provided "as is" during the pilot phase. We are not liable for any business decisions, losses, or damages
      arising from your use of the platform or from introductions facilitated through it.
    </p>

    <h2>8. Changes to Terms</h2>
    <p>
      We may update these terms as the platform evolves. Continued use of the platform after changes constitutes acceptance of
      the updated terms. Material changes will be communicated via email or platform notice.
    </p>

    <h2>9. Contact</h2>
    <p>
      Questions about these terms? Contact us at <a href="mailto:virtunera.dev@gmail.com" style={{ color: 'var(--primary)' }}>virtunera.dev@gmail.com</a>.
    </p>
  </motion.div>
);

export default TermsPage;
