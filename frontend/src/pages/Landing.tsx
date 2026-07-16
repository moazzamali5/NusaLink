import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] } })
};

const stats = [
  { value: '500+', label: 'Verified Businesses' },
  { value: '12', label: 'ASEAN Countries' },
  { value: '3,200+', label: 'Connections Made' },
  { value: '98%', label: 'Approval Rate' },
];

const features = [
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Admin-Vetted Directory',
    desc: 'Every organization is reviewed and approved by administrators before appearing in the public directory — ensuring quality and trust.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Smart Business Matching',
    desc: 'Our algorithm scores compatibility based on sector, country, needs, and offerings — surfacing the most relevant partners for your business.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: 'Facilitated Introductions',
    desc: 'Send introduction requests to potential partners. Administrators review and facilitate each connection, ensuring a trusted experience.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Opportunity Marketplace',
    desc: 'Discover and post funding rounds, joint ventures, partnerships, and programs tailored to the China-ASEAN business ecosystem.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'Structured Onboarding',
    desc: 'Submit your organization profile with verification documents through a streamlined onboarding process designed for quick approval.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Cross-Border Reach',
    desc: 'Built for the China-ASEAN corridor, NusaLink bridges Brunei Darussalam with a growing network of regional and international businesses.',
  },
];

const steps = [
  { num: '01', title: 'Create Your Account', desc: 'Sign up with email or Google and verify your identity in minutes.' },
  { num: '02', title: 'Submit Your Profile', desc: 'Fill in your organization details and upload verification documents for admin review.' },
  { num: '03', title: 'Get Approved & Discovered', desc: 'Once approved, your organization appears in the directory for others to find.' },
  { num: '04', title: 'Connect & Grow', desc: 'Browse matches, send introduction requests, and explore business opportunities.' },
];

const orgTypes = [
  { label: 'Startups', icon: '🚀', desc: 'Find investors, corporate partners, and market entry support.' },
  { label: 'MSMEs & SMEs', icon: '🏢', desc: 'Discover distribution channels, suppliers, and business networks.' },
  { label: 'Investors', icon: '💼', desc: 'Identify high-potential ventures in the ASEAN growth corridor.' },
  { label: 'Chambers', icon: '🏛️', desc: 'Connect your members with cross-border trade opportunities.' },
  { label: 'Corporates', icon: '🌐', desc: 'Source regional partners, suppliers, and innovation ecosystems.' },
  { label: 'Ecosystem Enablers', icon: '⚡', desc: 'Accelerators, incubators, and programs supporting business growth.' },
];

const Landing = () => {
  return (
    <div className="landing-v2">
      {/* Hero */}
      <section className="lv2-hero">
        <div className="lv2-hero__bg">
          <div className="lv2-hero__orb lv2-hero__orb--1" />
          <div className="lv2-hero__orb lv2-hero__orb--2" />
          <div className="lv2-hero__orb lv2-hero__orb--3" />
          <div className="lv2-hero__grid" />
        </div>

        <div className="lv2-hero__inner">
          <motion.div className="lv2-hero__content" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
            <motion.div variants={fadeUp} className="lv2-hero__badge">
              <span className="lv2-badge-dot" />
              China-ASEAN Business Network · Brunei Pilot
            </motion.div>

            <motion.h1 variants={fadeUp} className="lv2-hero__title">
              Where ASEAN Businesses{' '}
              <span className="lv2-gradient-text">Find Their Perfect Partners</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="lv2-hero__subtitle">
              NusaLink is the trusted platform connecting verified businesses across the China-ASEAN corridor.
              Admin-vetted profiles, smart matching, and facilitated introductions — all in one place.
            </motion.p>

            <motion.div variants={fadeUp} className="lv2-hero__actions">
              <Link to="/auth" className="lv2-btn-primary">
                Start For Free
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link to="/directory" className="lv2-btn-ghost">
                Browse Directory
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="lv2-hero__trust">
              <span className="lv2-trust-item">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Free to register
              </span>
              <span className="lv2-trust-item">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Admin-verified profiles
              </span>
              <span className="lv2-trust-item">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                No hidden fees
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="lv2-hero__visual"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="lv2-hero-card">
              <div className="lv2-hero-card__top">
                <div className="lv2-hero-card__dot lv2-hero-card__dot--green" />
                <div className="lv2-hero-card__dot lv2-hero-card__dot--yellow" />
                <div className="lv2-hero-card__dot lv2-hero-card__dot--red" />
              </div>
              <div className="lv2-hero-card__title">Active Matches Today</div>
              <div className="lv2-hero-card__score">93%</div>
              <div className="lv2-hero-card__label">Compatibility Score</div>

              <div className="lv2-hero-card__list">
                {[
                  { name: 'TechBridge BN', sector: 'Technology', match: '97%' },
                  { name: 'AgroLink Asia', sector: 'Agriculture', match: '91%' },
                  { name: 'Capital Nexus', sector: 'Finance', match: '88%' },
                ].map((item) => (
                  <div key={item.name} className="lv2-hero-card__item">
                    <div className="lv2-hero-card__avatar">{item.name[0]}</div>
                    <div className="lv2-hero-card__info">
                      <div className="lv2-hero-card__name">{item.name}</div>
                      <div className="lv2-hero-card__sector">{item.sector}</div>
                    </div>
                    <div className="lv2-hero-card__match">{item.match}</div>
                  </div>
                ))}
              </div>

              <div className="lv2-hero-card__footer">
                <div className="lv2-hero-card__footer-stat">
                  <span className="lv2-hero-card__footer-val">24</span>
                  <span className="lv2-hero-card__footer-key">New today</span>
                </div>
                <div className="lv2-hero-card__footer-stat">
                  <span className="lv2-hero-card__footer-val">6</span>
                  <span className="lv2-hero-card__footer-key">Countries</span>
                </div>
                <div className="lv2-hero-card__footer-stat">
                  <span className="lv2-hero-card__footer-val">98%</span>
                  <span className="lv2-hero-card__footer-key">Vetted</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="lv2-stats">
        <div className="lv2-stats__inner">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="lv2-stats__item"
              custom={i}
              initial="hidden"
              whileInView="show"
              variants={fadeUp}
              viewport={{ once: true }}
            >
              <div className="lv2-stats__value">{s.value}</div>
              <div className="lv2-stats__label">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="lv2-section">
        <div className="lv2-section__inner">
          <motion.div className="lv2-section__head" initial="hidden" whileInView="show" variants={fadeUp} viewport={{ once: true }}>
            <div className="lv2-section__kicker">Everything You Need</div>
            <h2 className="lv2-section__title">A complete platform for<br />business matchmaking</h2>
            <p className="lv2-section__subtitle">
              From verified profiles to intelligent matching and facilitated introductions —
              NusaLink provides all the tools for meaningful cross-border connections.
            </p>
          </motion.div>

          <div className="lv2-features-grid">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="lv2-feature-card"
                custom={i % 3}
                initial="hidden"
                whileInView="show"
                variants={fadeUp}
                viewport={{ once: true }}
              >
                <div className="lv2-feature-card__icon">{f.icon}</div>
                <h3 className="lv2-feature-card__title">{f.title}</h3>
                <p className="lv2-feature-card__desc">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="lv2-section lv2-section--dark">
        <div className="lv2-section__inner">
          <motion.div className="lv2-section__head" initial="hidden" whileInView="show" variants={fadeUp} viewport={{ once: true }}>
            <div className="lv2-section__kicker">Simple Process</div>
            <h2 className="lv2-section__title">Go from sign-up to partner<br />in four steps</h2>
          </motion.div>

          <div className="lv2-steps">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="lv2-step"
                custom={i}
                initial="hidden"
                whileInView="show"
                variants={fadeUp}
                viewport={{ once: true }}
              >
                <div className="lv2-step__num">{step.num}</div>
                <div className="lv2-step__connector" />
                <h3 className="lv2-step__title">{step.title}</h3>
                <p className="lv2-step__desc">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="lv2-section">
        <div className="lv2-section__inner">
          <motion.div className="lv2-section__head" initial="hidden" whileInView="show" variants={fadeUp} viewport={{ once: true }}>
            <div className="lv2-section__kicker">Built For You</div>
            <h2 className="lv2-section__title">Designed for every type<br />of business</h2>
            <p className="lv2-section__subtitle">
              Whether you're a startup seeking investment or a corporate looking for regional partners,
              NusaLink serves the entire ASEAN business ecosystem.
            </p>
          </motion.div>

          <div className="lv2-org-types">
            {orgTypes.map((org, i) => (
              <motion.div
                key={org.label}
                className="lv2-org-type"
                custom={i % 3}
                initial="hidden"
                whileInView="show"
                variants={fadeUp}
                viewport={{ once: true }}
              >
                <div className="lv2-org-type__icon">{org.icon}</div>
                <h3 className="lv2-org-type__label">{org.label}</h3>
                <p className="lv2-org-type__desc">{org.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="lv2-section">
        <div className="lv2-section__inner">
          <motion.div
            className="lv2-cta-banner"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="lv2-cta-banner__bg" />
            <div className="lv2-cta-banner__content">
              <div className="lv2-cta-banner__tag">Join the Network</div>
              <h2 className="lv2-cta-banner__title">Ready to find your next<br />business partner?</h2>
              <p className="lv2-cta-banner__sub">
                Join hundreds of verified businesses already connecting across the ASEAN corridor.
                Your next deal starts here.
              </p>
              <div className="lv2-cta-banner__actions">
                <Link to="/auth" className="lv2-btn-primary lv2-btn-primary--dark">
                  Get Started Free
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link to="/about" className="lv2-btn-outline--dark">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="lv2-cta-banner__visual">
              <div className="lv2-cta-stat">
                <div className="lv2-cta-stat__val">500+</div>
                <div className="lv2-cta-stat__key">Organizations</div>
              </div>
              <div className="lv2-cta-stat lv2-cta-stat--accent">
                <div className="lv2-cta-stat__val">12</div>
                <div className="lv2-cta-stat__key">Countries</div>
              </div>
              <div className="lv2-cta-stat">
                <div className="lv2-cta-stat__val">3.2K+</div>
                <div className="lv2-cta-stat__key">Connections</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
