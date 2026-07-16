import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, NavLink, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import AuthPage from './pages/AuthPage';
import DirectoryPage from './pages/DirectoryPage';
import ProfilePage from './pages/ProfilePage';
import ConnectionRequestsPage from './pages/ConnectionRequestsPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import AdminDashboard from './pages/AdminDashboard';
import NotFoundPage from './pages/NotFoundPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import SiteFooter from './components/SiteFooter';

const navItems = [
  { name: 'Directory', path: '/directory' },
  { name: 'Opportunities', path: '/opportunities' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const adminNavItems = [
  { name: 'Admin', path: '/admin' },
];

const AdminGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, loading } = useAuth();
  if (loading) return (
    <div className="auth-guard-loading">
      <div className="auth-guard-spinner" />
    </div>
  );
  if (!currentUser) return <Navigate to="/auth" />;
  if (currentUser.role !== 'admin' && currentUser.role !== 'super-admin') {
    return (
      <main className="access-denied">
        <div className="access-denied__icon">
          <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="access-denied__title">Access Denied</h1>
        <p className="access-denied__sub">You don't have permission to view this page.</p>
        <NavLink to="/" className="access-denied__link">Return Home</NavLink>
      </main>
    );
  }
  return <>{children}</>;
};

const Navigation: React.FC = () => {
  const { currentUser, signOutUser } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const userInitial = ((currentUser?.name || currentUser?.email || 'U').charAt(0) || 'U').toUpperCase();
  const displayName = (currentUser?.name || currentUser?.email || '').split('@')[0] || 'Profile';

  return (
    <header className={`navbar-v2${scrolled ? ' navbar-v2--scrolled' : ''}`}>
      <div className="navbar-v2__inner">
        <NavLink to="/" className="navbar-v2__brand" aria-label="NusaLink home">
          <img className="navbar-v2__logo" src="/images/logo.jpeg" alt="NusaLink" />
          <span className="navbar-v2__brand-name">NusaLink</span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="navbar-v2__nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `navbar-v2__link${isActive ? ' navbar-v2__link--active' : ''}`}
            >
              {item.name}
            </NavLink>
          ))}
          {(currentUser?.role === 'admin' || currentUser?.role === 'super-admin') &&
            adminNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `navbar-v2__link navbar-v2__link--admin${isActive ? ' navbar-v2__link--active' : ''}`}
              >
                {item.name}
              </NavLink>
            ))
          }
        </nav>

        {/* Desktop auth */}
        <div className="navbar-v2__auth">
          {currentUser ? (
            <>
              <NavLink to="/requests" className={({ isActive }) => `navbar-v2__requests${isActive ? ' navbar-v2__link--active' : ''}`}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Requests
              </NavLink>
              <NavLink to="/profile" className={({ isActive }) => `navbar-v2__profile${isActive ? ' navbar-v2__link--active' : ''}`}>
                <span className="navbar-v2__avatar">{userInitial}</span>
                <span className="navbar-v2__username">{displayName}</span>
              </NavLink>
              <button className="navbar-v2__signout" onClick={signOutUser}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/auth" className="navbar-v2__login">Log in</NavLink>
              <NavLink to="/auth" className="navbar-v2__signup">Get Started</NavLink>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className={`navbar-v2__toggle${mobileOpen ? ' navbar-v2__toggle--open' : ''}`}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar-v2__mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `navbar-v2__mobile-link${isActive ? ' navbar-v2__mobile-link--active' : ''}`}
              >
                {item.name}
              </NavLink>
            ))}
            {(currentUser?.role === 'admin' || currentUser?.role === 'super-admin') && (
              <NavLink to="/admin" className={({ isActive }) => `navbar-v2__mobile-link${isActive ? ' navbar-v2__mobile-link--active' : ''}`}>
                Admin
              </NavLink>
            )}
            {currentUser ? (
              <>
                <NavLink to="/requests" className={({ isActive }) => `navbar-v2__mobile-link${isActive ? ' navbar-v2__mobile-link--active' : ''}`}>
                  Requests
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => `navbar-v2__mobile-link${isActive ? ' navbar-v2__mobile-link--active' : ''}`}>
                  My Profile
                </NavLink>
                <button className="navbar-v2__mobile-signout" onClick={signOutUser}>
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/auth" className={({ isActive }) => `navbar-v2__mobile-link${isActive ? ' navbar-v2__mobile-link--active' : ''}`}>
                  Log In
                </NavLink>
                <NavLink to="/auth" className="navbar-v2__mobile-cta">
                  Get Started Free
                </NavLink>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Navigation />
        <main className="page-shell">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/directory" element={<DirectoryPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/requests" element={<ConnectionRequestsPage />} />
              <Route path="/opportunities" element={<OpportunitiesPage />} />
              <Route path="/admin" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <SiteFooter />
      </div>
    </AuthProvider>
  );
}

export default App;
