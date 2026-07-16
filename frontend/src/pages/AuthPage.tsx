import type { FormEvent } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { loginWithGoogle, registerUser, loginUser } from '../firebase';

type AuthMode = 'login' | 'register';

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M21.35 11.1H21V10H12v3h4.35c-.72 2.1-2.7 3.6-5.1 3.6-3.1 0-5.6-2.5-5.6-5.6S8.15 4.4 11.25 4.4c1.5 0 2.9.6 3.9 1.6l2.1-2.1C15.95 2.6 13.7 1.5 11.25 1.5 6.65 1.5 2.9 5.25 2.9 9.85s3.75 8.35 8.35 8.35c4.75 0 8.05-3.35 8.05-8.05 0-.7-.1-1.2-.2-1.55Z"
    />
  </svg>
);

const AuthPage = () => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      if (mode === 'register') {
        if (!name.trim()) {
          setMessage('Please enter your name first.');
          setLoading(false);
          return;
        }
        if (password !== confirmPassword) {
          setMessage('Password and confirm password must match.');
          setLoading(false);
          return;
        }
        await registerUser(email, password, name);
        setMessage('Registration successful. Verification email sent, and you are logged in.');
      } else {
        await loginUser(email, password);
        setMessage('Login successful.');
      }
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setName('');
      navigate('/profile');
    } catch (error: any) {
      setMessage(error?.message || 'Auth failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onGoogle = async () => {
    setMessage('');
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      navigate('/profile');
    } catch (error: any) {
      setMessage(error?.message || 'Google sign-in failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="auth-page"
    >
      <div className="auth-layout">
        <div className="auth-card">
          <div className="auth-card__inner">
            <div className="auth-card__header">
              <div className="auth-card__title">{mode === 'login' ? 'Welcome back' : 'Create your account'}</div>
              <div className="auth-card__subtitle">
                {mode === 'login'
                  ? 'Sign in to manage your organization profile and requests.'
                  : 'Sign up to submit your organization for admin review.'}
              </div>

              <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
                <button
                  type="button"
                  className={mode === 'login' ? 'auth-tab auth-tab--active' : 'auth-tab'}
                  onClick={() => setMode('login')}
                  role="tab"
                >
                  Login
                </button>
                <button
                  type="button"
                  className={mode === 'register' ? 'auth-tab auth-tab--active' : 'auth-tab'}
                  onClick={() => setMode('register')}
                  role="tab"
                >
                  Sign up
                </button>
              </div>
            </div>

            <button type="button" className="auth-social" onClick={onGoogle} disabled={googleLoading}>
              <GoogleIcon />
              {googleLoading ? 'Connecting...' : 'Continue with Google'}
            </button>

            <div className="auth-or">
              <span />
              <div>or</div>
              <span />
            </div>

            <form className="auth-form" onSubmit={onSubmit}>
              {mode === 'register' && (
                <>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" type="text" required />
                </>
              )}

              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                type="password"
                required
                minLength={6}
              />
              {mode === 'register' && (
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  type="password"
                  required
                  minLength={6}
                  style={{ marginTop: '10px' }}
                />
              )}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? 'Processing...' : mode === 'login' ? 'Log in' : 'Create account'}
              </button>
            </form>

            {message ? <p className="message auth-message">{message}</p> : null}

            <div className="auth-legal">
              {mode === 'login' ? (
                <>
                  New here?{' '}
                  <button type="button" className="auth-link" onClick={() => setMode('register')}>
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  By continuing, you agree to our{' '}
                  <NavLink to="/terms" className="auth-inlineLink">
                    Terms
                  </NavLink>{' '}
                  and{' '}
                  <NavLink to="/privacy" className="auth-inlineLink">
                    Privacy
                  </NavLink>
                  .
                </>
              )}
            </div>
          </div>
        </div>

        <div className="auth-visual">
          <div className="auth-visual__inner">
            <div className="auth-visual__brand">
              <img src="/images/logo.jpeg" alt="NusaLink logo" />
              <div>
                <div className="auth-visual__name">NusaLink</div>
                <div className="auth-visual__sub">Trusted discovery for cross-border business matchmaking.</div>
              </div>
            </div>

            <div className="auth-visual__cards" aria-label="Platform highlights">
              {[{
                title: 'Structured onboarding',
                desc: 'Profile + verification docs.',
                icon: (
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 7h10M7 12h10M7 17h10" />
                    <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
                  </svg>
                )
              },
              {
                title: 'Admin approval',
                desc: 'Vetted directory discovery.',
                icon: (
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M10 13h4M10 17h6M10 9h1" />
                  </svg>
                )
              },
              {
                title: 'Intro requests',
                desc: 'Admins facilitate next steps.',
                icon: (
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-1.9 5.1c-1.8 2.3-4.8 3.4-7.6 3-2.7-.4-5-2.2-6.2-4.6A8.5 8.5 0 0 1 6.4 4.9c2-1.2 4.6-1.4 6.8-.5" />
                    <path d="M22 4L12 14.01l-3-3" />
                  </svg>
                )
              }].map((x, index) => (
                <motion.div
                  key={x.title}
                  className="auth-visual__card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="auth-visual__cardTitle">{x.title}</div>
                  <div className="auth-visual__cardDesc">{x.desc}</div>
                  <div className="auth-visual__cardIcon">{x.icon}</div>
                </motion.div>
              ))}
            </div>

            <div className="auth-visual__fineprint">
              MVP pilot market: <strong>Brunei Darussalam</strong>. Built for the China-ASEAN ecosystem.
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default AuthPage;
