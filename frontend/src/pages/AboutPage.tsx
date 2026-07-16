import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay: i * 0.1 },
});

const values = [
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Trust First',
    desc: 'Every organization is reviewed by our admin team before appearing in the directory. No automated approvals — only verified, vetted profiles.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Regional Focus',
    desc: 'Built specifically for the China-ASEAN corridor with Brunei Darussalam as the pilot hub. We understand local market dynamics.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Human-Facilitated',
    desc: 'Our admins don\'t just approve profiles — they actively facilitate introductions between matched businesses, ensuring quality connections.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Speed & Simplicity',
    desc: 'Register in minutes. Our streamlined onboarding gets your organization live quickly so you can start discovering partners without friction.',
  },
];

const team = [
  { name: 'NusaLink Admin', role: 'Platform Administrator', initial: 'A' },
  { name: 'Verification Team', role: 'Profile Review & Approval', initial: 'V' },
  { name: 'Support Desk', role: 'Onboarding & Partnership Support', initial: 'S' },
];

const AboutPage = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="about-page-v2">
      {/* Hero */}
      <div className="about-hero">
        <motion.div {...fadeUp()} className="about-hero__content">
          <div className="page-header__kicker">About NusaLink</div>
          <h1 className="about-hero__title">Bridging ASEAN Businesses<br />with Trusted Connections</h1>
          <p className="about-hero__sub">
            NusaLink is a Brunei-led business matchmaking platform designed to reduce discovery friction
            and accelerate trusted cross-border connections across the China-ASEAN ecosystem.
          </p>
          <div className="about-hero__actions">
            <Link to="/auth" className="lv2-btn-primary">Join the Network</Link>
            <Link to="/directory" className="lv2-btn-ghost">View Directory</Link>
          </div>
        </motion.div>

        <div className="about-hero__stats">
          {[
            { val: '2024', key: 'Founded' },
            { val: 'Brunei', key: 'Pilot Hub' },
            { val: 'ASEAN+', key: 'Market Scope' },
            { val: 'Admin-Vetted', key: 'All Profiles' },
          ].map((s, i) => (
            <motion.div key={s.key} {...fadeUp(i * 0.5 + 0.2)} className="about-stat">
              <div className="about-stat__val">{s.val}</div>
              <div className="about-stat__key">{s.key}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <div className="about-section">
        <div className="about-section__inner">
          <motion.div {...fadeUp()} className="about-mission">
            <div className="about-mission__badge">Our Mission</div>
            <h2 className="about-mission__title">Reducing friction in cross-border business discovery</h2>
            <div className="about-mission__body">
              <p>
                NusaLink was built to solve a real problem: finding the right business partners across borders is slow, expensive, and uncertain.
                Traditional methods — trade shows, cold outreach, intermediaries — lack structure and verification.
              </p>
              <p>
                We provide a structured, admin-verified platform where startups, SMEs, investors, chambers, corporates,
                and ecosystem enablers can build profiles, get vetted, and connect with confidence.
              </p>
              <p>
                Our pilot focuses on the Brunei Darussalam market — a strategic gateway to both ASEAN and China —
                with plans to expand across the region as the network grows.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="about-section about-section--dark">
        <div className="about-section__inner">
          <motion.div {...fadeUp()} className="lv2-section__head">
            <div className="lv2-section__kicker">Our Principles</div>
            <h2 className="lv2-section__title">What we stand for</h2>
          </motion.div>
          <div className="lv2-features-grid">
            {values.map((v, i) => (
              <motion.div key={v.title} {...fadeUp(i % 2 * 0.15)} className="lv2-feature-card">
                <div className="lv2-feature-card__icon">{v.icon}</div>
                <h3 className="lv2-feature-card__title">{v.title}</h3>
                <p className="lv2-feature-card__desc">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* How we work */}
      <div className="about-section">
        <div className="about-section__inner">
          <motion.div {...fadeUp()} className="lv2-section__head">
            <div className="lv2-section__kicker">The Process</div>
            <h2 className="lv2-section__title">How NusaLink works</h2>
          </motion.div>
          <div className="lv2-steps">
            {[
              { num: '01', title: 'Organizations Register', desc: 'Businesses, investors, and enablers create accounts and submit their profiles with verification documents.' },
              { num: '02', title: 'Admin Review & Approval', desc: 'Our team reviews each submission thoroughly before approving organizations to appear in the directory.' },
              { num: '03', title: 'Directory Discovery', desc: 'Approved organizations are discoverable via search, filters, and AI-powered compatibility scoring.' },
              { num: '04', title: 'Facilitated Introductions', desc: 'When organizations request connections, our admins review and facilitate the introduction process.' },
            ].map((s, i) => (
              <motion.div key={s.num} {...fadeUp(i * 0.1)} className="lv2-step">
                <div className="lv2-step__num">{s.num}</div>
                <div className="lv2-step__connector" />
                <h3 className="lv2-step__title">{s.title}</h3>
                <p className="lv2-step__desc">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="about-section about-section--dark">
        <div className="about-section__inner">
          <motion.div {...fadeUp()} className="lv2-section__head">
            <div className="lv2-section__kicker">The Team</div>
            <h2 className="lv2-section__title">Who keeps NusaLink running</h2>
          </motion.div>
          <div className="about-team">
            {team.map((member, i) => (
              <motion.div key={member.name} {...fadeUp(i * 0.12)} className="about-team-card">
                <div className="about-team-card__avatar">{member.initial}</div>
                <div className="about-team-card__name">{member.name}</div>
                <div className="about-team-card__role">{member.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="about-section">
        <div className="about-section__inner">
          <motion.div {...fadeUp()} className="lv2-cta-banner">
            <div className="lv2-cta-banner__bg" />
            <div className="lv2-cta-banner__content">
              <div className="lv2-cta-banner__tag">Get Started</div>
              <h2 className="lv2-cta-banner__title">Ready to join the NusaLink network?</h2>
              <p className="lv2-cta-banner__sub">Register your organization today and start connecting with verified businesses across ASEAN.</p>
              <div className="lv2-cta-banner__actions">
                <Link to="/auth" className="lv2-btn-primary lv2-btn-primary--dark">Register Now</Link>
                <Link to="/contact" className="lv2-btn-outline--dark">Contact Us</Link>
              </div>
            </div>
            <div className="lv2-cta-banner__visual">
              <div className="lv2-cta-stat"><div className="lv2-cta-stat__val">500+</div><div className="lv2-cta-stat__key">Organizations</div></div>
              <div className="lv2-cta-stat lv2-cta-stat--accent"><div className="lv2-cta-stat__val">12</div><div className="lv2-cta-stat__key">Countries</div></div>
              <div className="lv2-cta-stat"><div className="lv2-cta-stat__val">3.2K+</div><div className="lv2-cta-stat__key">Connections</div></div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;
