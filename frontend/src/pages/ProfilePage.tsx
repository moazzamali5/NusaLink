import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createOrganization, getOrganizationByUser, getUserPendingOrganizations } from '../firebase';
import { useAuth } from '../context/AuthContext';

interface OrgSubmission {
  id: string;
  name: string;
  status: 'approved' | 'pending' | 'rejected' | 'submitted' | 'under review' | 'suspended';
  createdAt: string;
  updatedAt?: string;
}

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: string }> = {
  approved:      { label: 'Approved',     color: '#10b981', bg: 'rgba(16,185,129,0.12)',  icon: '✓' },
  pending:       { label: 'Pending',      color: '#f59e0b', bg: 'rgba(245,158,11,0.12)',  icon: '⏳' },
  submitted:     { label: 'Submitted',    color: '#f59e0b', bg: 'rgba(245,158,11,0.12)',  icon: '📨' },
  'under review':{ label: 'Under Review', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)',  icon: '🔍' },
  rejected:      { label: 'Rejected',     color: '#ef4444', bg: 'rgba(239,68,68,0.12)',   icon: '✕' },
  suspended:     { label: 'Suspended',    color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)',  icon: '⏸' },
};

const ORG_TYPES = ['Startup', 'MSME', 'SME', 'Investor', 'Chamber', 'Corporate', 'Ecosystem Enabler'];
const SECTORS = ['Technology', 'Finance', 'Agriculture', 'Manufacturing', 'Healthcare', 'Education', 'Retail', 'Energy', 'Tourism', 'Other'];

const ProfilePage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [orgName, setOrgName] = useState('');
  const [type, setType] = useState('Startup');
  const [country, setCountry] = useState('Brunei');
  const [sector, setSector] = useState('');
  const [offerings, setOfferings] = useState('');
  const [needs, setNeeds] = useState('');
  const [documents, setDocuments] = useState<File[]>([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');
  const [userOrgs, setUserOrgs] = useState<OrgSubmission[]>([]);
  const [approvedOrg, setApprovedOrg] = useState<OrgSubmission | null>(null);
  const [latestOrg, setLatestOrg] = useState<OrgSubmission | null>(null);
  const [hasPending, setHasPending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const loadOrgs = async () => {
    if (!currentUser) { setLoading(false); return; }
    try {
      const orgs = await getOrganizationByUser(currentUser.uid);
      setUserOrgs(orgs as OrgSubmission[]);
      const pending = await getUserPendingOrganizations(currentUser.uid);
      setHasPending(pending.length > 0);
      const approved = (orgs as OrgSubmission[]).find((o) => o.status === 'approved') || null;
      setApprovedOrg(approved);
      const latest = (orgs as OrgSubmission[]).reduce((prev, cur) => {
        return new Date(cur?.createdAt || 0) > new Date(prev?.createdAt || 0) ? cur : prev;
      }, (orgs as OrgSubmission[])[0] || null);
      setLatestOrg(latest);
    } catch (err) {
      console.error('Failed to load orgs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadOrgs(); }, [currentUser]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!currentUser) { setMessage('Please login first.'); setMessageType('error'); return; }
    if (hasPending || approvedOrg) { setMessage('You already have an active submission.'); setMessageType('error'); return; }
    setSubmitting(true);
    setMessage('');
    try {
      await createOrganization({ name: orgName, type, country, sector, offerings, needs, createdBy: currentUser.uid, ownerEmail: currentUser.email });
      setMessage('Organization submitted successfully! Await admin review.');
      setMessageType('success');
      setSubmitted(true);
      setOrgName(''); setType('Startup'); setCountry('Brunei'); setSector(''); setOfferings(''); setNeeds('');
      await loadOrgs();
    } catch (error: any) {
      setMessage('Failed: ' + (error?.message || 'Unknown error'));
      setMessageType('error');
    } finally {
      setSubmitting(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="profile-unauthenticated">
        <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2" opacity="0.4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <h2>Sign in to manage your profile</h2>
        <button className="btn-gold" onClick={() => navigate('/auth')}>Sign In</button>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="profile-page-v2">
      {/* Header */}
      <div className="page-header">
        <div className="page-header__kicker">My Account</div>
        <h1 className="page-header__title">Organization Profile</h1>
        <p className="page-header__sub">
          Submit your organization for admin review. Once approved, you'll appear in the directory and can connect with others.
        </p>
      </div>

      <div className="profile-layout">
        {/* Left: status + info */}
        <div className="profile-sidebar">
          {/* User info */}
          <div className="profile-user-card">
            <div className="profile-user-card__avatar">
              {(currentUser.name || currentUser.email || 'U').charAt(0).toUpperCase()}
            </div>
            <div className="profile-user-card__info">
              <div className="profile-user-card__name">{currentUser.name || 'Your Account'}</div>
              <div className="profile-user-card__email">{currentUser.email}</div>
              <div className={`profile-user-card__verified${currentUser.emailVerified ? ' profile-user-card__verified--yes' : ''}`}>
                {currentUser.emailVerified ? (
                  <><svg width="13" height="13" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg> Email verified</>
                ) : (
                  <><svg width="13" height="13" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg> Email not verified</>
                )}
              </div>
            </div>
          </div>

          {/* Submissions */}
          <div className="profile-submissions">
            <div className="profile-submissions__head">
              <h3>Your Submissions</h3>
              <span className="profile-submissions__count">{userOrgs.length}</span>
            </div>
            {loading ? (
              <div className="profile-submissions__loading">Loading...</div>
            ) : userOrgs.length === 0 ? (
              <div className="profile-submissions__empty">No submissions yet.</div>
            ) : (
              <div className="profile-submissions__list">
                {userOrgs.map((org) => {
                  const cfg = statusConfig[org.status] || statusConfig.pending;
                  return (
                    <div key={org.id} className="profile-sub-item">
                      <div className="profile-sub-item__icon" style={{ background: cfg.bg, color: cfg.color }}>{cfg.icon}</div>
                      <div className="profile-sub-item__body">
                        <div className="profile-sub-item__name">{org.name}</div>
                        <div className="profile-sub-item__status" style={{ color: cfg.color }}>{cfg.label}</div>
                        <div className="profile-sub-item__date">{new Date(org.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick actions */}
          {approvedOrg && (
            <div className="profile-quick-actions">
              <div className="profile-quick-actions__label">Quick Actions</div>
              <button className="profile-quick-actions__btn" onClick={() => navigate('/directory')}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                Browse Directory
              </button>
              <button className="profile-quick-actions__btn" onClick={() => navigate('/requests')}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                Manage Requests
              </button>
              <button className="profile-quick-actions__btn" onClick={() => navigate('/opportunities')}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Explore Opportunities
              </button>
            </div>
          )}
        </div>

        {/* Right: form */}
        <div className="profile-main">
          {loading ? (
            <div className="profile-main__loading">Loading your profile...</div>
          ) : approvedOrg ? (
            <div className="profile-approved-banner">
              <div className="profile-approved-banner__icon">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="#10b981" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="profile-approved-banner__title">Organization Approved</h3>
                <p className="profile-approved-banner__sub">
                  <strong>{approvedOrg.name}</strong> is live in the directory. You can now browse matches and send connection requests.
                </p>
              </div>
            </div>
          ) : hasPending ? (
            <div className="profile-pending-banner">
              <div className="profile-pending-banner__icon">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="#f59e0b" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="profile-pending-banner__title">Submission Under Review</h3>
                <p className="profile-pending-banner__sub">Your submission is being reviewed by our admin team. You'll be notified once approved.</p>
              </div>
            </div>
          ) : (
            <>
              {latestOrg?.status === 'rejected' && (
                <div className="profile-rejected-banner">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#ef4444" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Your previous submission <strong>{latestOrg.name}</strong> was rejected. Please revise and resubmit.</span>
                </div>
              )}

              <div className="profile-form-card">
                <h2 className="profile-form-card__title">Submit Your Organization</h2>
                <p className="profile-form-card__sub">Fill in the details below. Our admin team reviews all submissions within 1–2 business days.</p>

                <form className="profile-form-v2" onSubmit={onSubmit}>
                  <div className="profile-form-row">
                    <div className="profile-form-field">
                      <label className="profile-form-label">Organization Name <span>*</span></label>
                      <input className="profile-form-input" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="e.g. TechBridge Brunei" required />
                    </div>
                    <div className="profile-form-field">
                      <label className="profile-form-label">Organization Type <span>*</span></label>
                      <select className="profile-form-input" value={type} onChange={(e) => setType(e.target.value)}>
                        {ORG_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="profile-form-row">
                    <div className="profile-form-field">
                      <label className="profile-form-label">Country <span>*</span></label>
                      <input className="profile-form-input" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="e.g. Brunei" required />
                    </div>
                    <div className="profile-form-field">
                      <label className="profile-form-label">Sector <span>*</span></label>
                      <select className="profile-form-input" value={sector} onChange={(e) => setSector(e.target.value)} required>
                        <option value="">Select sector...</option>
                        {SECTORS.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="profile-form-field profile-form-field--full">
                    <label className="profile-form-label">What your organization offers <span>*</span></label>
                    <textarea className="profile-form-input profile-form-textarea" value={offerings} onChange={(e) => setOfferings(e.target.value)} placeholder="Describe your products, services, or expertise..." rows={3} required />
                  </div>

                  <div className="profile-form-field profile-form-field--full">
                    <label className="profile-form-label">What your organization needs <span>*</span></label>
                    <textarea className="profile-form-input profile-form-textarea" value={needs} onChange={(e) => setNeeds(e.target.value)} placeholder="Describe what you're looking for — investors, partners, market access, etc." rows={3} required />
                  </div>

                  <div className="profile-form-field profile-form-field--full">
                    <label className="profile-form-label">Verification Documents</label>
                    <div className="profile-form-file-zone">
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.jpg,.png"
                        onChange={(e) => setDocuments(Array.from(e.target.files || []))}
                        className="profile-form-file-input"
                        id="doc-upload"
                      />
                      <label htmlFor="doc-upload" className="profile-form-file-label">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        {documents.length > 0 ? `${documents.length} file(s) selected` : 'Click to upload documents (PDF, DOC, images)'}
                      </label>
                      {documents.length > 0 && (
                        <div className="profile-form-file-list">
                          {documents.map((d, i) => <span key={i} className="profile-form-file-item">{d.name}</span>)}
                        </div>
                      )}
                    </div>
                    <p className="profile-form-hint">Business registration, certificates, or any relevant documentation. Max 10MB per file.</p>
                  </div>

                  {message && (
                    <div className={`profile-form-message profile-form-message--${messageType}`}>
                      {message}
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    className="profile-form-submit"
                    disabled={submitting || submitted}
                    whileHover={{ scale: (submitting || submitted) ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {submitted ? 'Submitted — Awaiting Review' : submitting ? 'Submitting...' : 'Submit for Review'}
                  </motion.button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePage;
