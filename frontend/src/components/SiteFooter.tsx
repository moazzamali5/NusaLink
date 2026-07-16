import { NavLink } from 'react-router-dom';

const SiteFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-v2">
      <div className="footer-v2__inner">
        {/* Brand column */}
        <div className="footer-v2__brand">
          <div className="footer-v2__logo-row">
            <img className="footer-v2__logo" src="/images/logo.jpeg" alt="NusaLink" />
            <span className="footer-v2__name">NusaLink</span>
          </div>
          <p className="footer-v2__tagline">
            Trusted cross-border business matchmaking for the China-ASEAN ecosystem.
            Admin-vetted profiles, intelligent matching, and facilitated introductions.
          </p>
          <div className="footer-v2__badges">
            <span className="footer-v2__badge">🇧🇳 Brunei Pilot</span>
            <span className="footer-v2__badge">🌏 ASEAN Network</span>
          </div>
        </div>

        {/* Platform links */}
        <div className="footer-v2__col">
          <div className="footer-v2__col-title">Platform</div>
          <nav className="footer-v2__links">
            <NavLink to="/directory">Directory</NavLink>
            <NavLink to="/opportunities">Opportunities</NavLink>
            <NavLink to="/requests">My Requests</NavLink>
            <NavLink to="/profile">My Profile</NavLink>
          </nav>
        </div>

        {/* Company links */}
        <div className="footer-v2__col">
          <div className="footer-v2__col-title">Company</div>
          <nav className="footer-v2__links">
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/auth">Get Started</NavLink>
          </nav>
        </div>

        {/* Legal links */}
        <div className="footer-v2__col">
          <div className="footer-v2__col-title">Legal</div>
          <nav className="footer-v2__links">
            <NavLink to="/terms">Terms of Service</NavLink>
            <NavLink to="/privacy">Privacy Policy</NavLink>
          </nav>
          <div className="footer-v2__col-title" style={{ marginTop: '1.5rem' }}>Reach Us</div>
          <a href="mailto:virtunera.dev@gmail.com" className="footer-v2__email">virtunera.dev@gmail.com</a>
        </div>
      </div>

      <div className="footer-v2__bottom">
        <span>© {year} NusaLink. All rights reserved.</span>
        <span className="footer-v2__bottom-note">Built for the China-ASEAN Business Ecosystem · Pilot: Brunei Darussalam</span>
      </div>
    </footer>
  );
};

export default SiteFooter;
