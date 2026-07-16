import { motion } from 'framer-motion';

const PrivacyPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="legal-page-v2">
    <div className="page-header">
      <div className="page-header__kicker">Legal</div>
      <h1 className="page-header__title">Privacy Policy</h1>
      <p className="page-header__sub">How NusaLink collects, uses, and protects your information</p>
    </div>

    <p className="legal-meta">Last updated: 2024 · Draft for pilot MVP — review with your legal team before final launch.</p>

    <h2>1. Introduction</h2>
    <p>
      NusaLink is committed to protecting your privacy. This policy explains what information we collect, how we use it,
      and the choices you have regarding your data during the pilot program in Brunei Darussalam.
    </p>

    <h2>2. Information We Collect</h2>
    <p>We collect the following categories of information:</p>
    <ul>
      <li><strong>Account data:</strong> Email address and authentication credentials used to create and secure your account.</li>
      <li><strong>Organization profile:</strong> Business name, sector, country, description, needs, offerings, and contact details you provide.</li>
      <li><strong>Verification documents:</strong> Documents uploaded during the onboarding process for admin eligibility review.</li>
      <li><strong>Usage data:</strong> Pages visited, connection requests made, and interactions within the platform.</li>
    </ul>

    <h2>3. How We Use Your Information</h2>
    <ul>
      <li>To create and manage your account and organization profile.</li>
      <li>To review and approve organization submissions for the directory.</li>
      <li>To facilitate introductions between matched organizations.</li>
      <li>To improve platform features and user experience.</li>
      <li>To communicate with you about your account and platform updates.</li>
    </ul>

    <h2>4. Information Sharing</h2>
    <p>
      Approved organization profiles are visible to other verified users in the directory. We do not sell your personal data
      to third parties. Verification documents are only accessible to NusaLink administrators and are not shared externally.
    </p>

    <h2>5. Data Retention &amp; Deletion</h2>
    <p>
      Account and profile data is retained for as long as necessary to operate the platform. If you wish to delete your account
      or organization profile, contact us at <a href="mailto:virtunera.dev@gmail.com" style={{ color: 'var(--primary)' }}>virtunera.dev@gmail.com</a>.
      Deletion requests will be processed in line with pilot program requirements.
    </p>

    <h2>6. Security</h2>
    <p>
      We use Firebase Authentication and Firestore with appropriate security rules to protect your data. While we take
      reasonable measures to secure your information, no system is completely immune to risk.
    </p>

    <h2>7. Cookies &amp; Analytics</h2>
    <p>
      The platform may use basic cookies for session management. We do not currently use third-party advertising cookies.
      Analytics, if used, are limited to aggregate usage patterns to improve the platform.
    </p>

    <h2>8. Your Rights</h2>
    <p>
      Depending on your jurisdiction, you may have rights to access, correct, or delete your personal data. Contact us to
      exercise any of these rights and we will respond within a reasonable timeframe.
    </p>

    <h2>9. Changes to This Policy</h2>
    <p>
      We may update this privacy policy as the platform evolves. We will notify you of material changes via email or
      a prominent notice on the platform.
    </p>

    <h2>10. Contact</h2>
    <p>
      Privacy questions or requests? Reach us at <a href="mailto:virtunera.dev@gmail.com" style={{ color: 'var(--primary)' }}>virtunera.dev@gmail.com</a>.
    </p>
  </motion.div>
);

export default PrivacyPage;
