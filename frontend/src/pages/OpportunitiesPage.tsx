import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { createOpportunity, getOpportunities, OpportunityResponse } from '../firebase';

type Opportunity = OpportunityResponse;

const categoryColors: Record<string, string> = {
  Technology: '#4f8ef7',
  Finance: '#c7ad6e',
  Agriculture: '#6e9f5e',
  Healthcare: '#e87676',
  Education: '#9b72cf',
  Manufacturing: '#e8a34a',
  Tourism: '#4ac8c8',
  Energy: '#e8c94a',
  Other: '#6b7280',
};

const getColor = (sector: string) => categoryColors[sector] || categoryColors.Other;

const SECTORS = ['Technology', 'Finance', 'Agriculture', 'Healthcare', 'Education', 'Manufacturing', 'Tourism', 'Energy', 'Other'];

const OppCard = ({ opp }: { opp: Opportunity }) => {
  const color = getColor(opp.sector);
  const isExpired = opp.deadline ? new Date(opp.deadline) < new Date() : false;

  return (
    <motion.article
      className="opp-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35 }}
    >
      <div className="opp-card__top" style={{ background: `${color}18`, borderBottom: `1px solid ${color}30` }}>
        <span className="opp-card__sector" style={{ color, background: `${color}22` }}>{opp.sector || 'General'}</span>
        {isExpired && <span className="opp-card__expired">Expired</span>}
      </div>
      <div className="opp-card__body">
        <h3 className="opp-card__title">{opp.title}</h3>
        <p className="opp-card__desc">{opp.description}</p>
      </div>
      <div className="opp-card__footer">
        <div className="opp-card__meta">
          {opp.country && (
            <span className="opp-card__meta-item">
              <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {opp.country}
            </span>
          )}
          {opp.deadline && (
            <span className={`opp-card__meta-item${isExpired ? ' opp-card__meta-item--expired' : ''}`}>
              <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {new Date(opp.deadline).toLocaleDateString()}
            </span>
          )}
        </div>
        <div className="opp-card__poster">
          Posted by <strong>{opp.postedBy || 'Unknown'}</strong>
        </div>
      </div>
    </motion.article>
  );
};

const OpportunitiesPage = () => {
  const { currentUser } = useAuth();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', description: '', sector: '', country: '', deadline: '' });
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState<'success' | 'error'>('success');
  const [showForm, setShowForm] = useState(false);
  const [filterSector, setFilterSector] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getOpportunities();
        setOpportunities(data as Opportunity[]);
      } catch (err: any) {
        setFeedback(err?.message || 'Failed to load opportunities');
        setFeedbackType('error');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const onSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!currentUser) { setFeedback('Login required to post an opportunity.'); setFeedbackType('error'); return; }
    setSubmitting(true);
    try {
      const newOpp = await createOpportunity({ ...form, postedBy: currentUser.email });
      setOpportunities((prev) => [(newOpp as Opportunity), ...prev]);
      setFeedback('Opportunity posted successfully!');
      setFeedbackType('success');
      setForm({ title: '', description: '', sector: '', country: '', deadline: '' });
      setShowForm(false);
    } catch (err: any) {
      setFeedback(err?.message || 'Failed to post opportunity');
      setFeedbackType('error');
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = filterSector ? opportunities.filter(o => o.sector === filterSector) : opportunities;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="opp-page">
      {/* Header */}
      <div className="page-header">
        <div className="page-header__kicker">Opportunities</div>
        <h1 className="page-header__title">Business Opportunities</h1>
        <p className="page-header__sub">
          Discover funding rounds, partnership programs, joint ventures, and more across the ASEAN ecosystem.
        </p>
      </div>

      {/* Actions bar */}
      <div className="opp-bar">
        <div className="opp-bar__filters">
          <select className="opp-bar__select" value={filterSector} onChange={(e) => setFilterSector(e.target.value)}>
            <option value="">All Sectors</option>
            {SECTORS.map(s => <option key={s}>{s}</option>)}
          </select>
          {filterSector && (
            <button className="dir-filters__clear" onClick={() => setFilterSector('')}>Clear</button>
          )}
        </div>
        {currentUser && (
          <button className="opp-bar__post-btn" onClick={() => setShowForm((v) => !v)}>
            {showForm ? (
              <>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                Cancel
              </>
            ) : (
              <>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                Post Opportunity
              </>
            )}
          </button>
        )}
      </div>

      {/* Post form */}
      <AnimatePresence>
        {showForm && currentUser && (
          <motion.div
            className="opp-form-card"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="opp-form-card__title">Post a New Opportunity</h3>
            <form className="opp-form" onSubmit={onSave}>
              <div className="opp-form__row">
                <div className="profile-form-field">
                  <label className="profile-form-label">Title <span>*</span></label>
                  <input className="profile-form-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Seed Funding Round Open" required />
                </div>
                <div className="profile-form-field">
                  <label className="profile-form-label">Sector <span>*</span></label>
                  <select className="profile-form-input" value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} required>
                    <option value="">Select sector...</option>
                    {SECTORS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="opp-form__row">
                <div className="profile-form-field">
                  <label className="profile-form-label">Country <span>*</span></label>
                  <input className="profile-form-input" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="e.g. Brunei" required />
                </div>
                <div className="profile-form-field">
                  <label className="profile-form-label">Deadline <span>*</span></label>
                  <input className="profile-form-input" type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} required />
                </div>
              </div>
              <div className="profile-form-field profile-form-field--full">
                <label className="profile-form-label">Description <span>*</span></label>
                <textarea className="profile-form-input profile-form-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the opportunity in detail..." rows={4} required />
              </div>
              <button type="submit" className="profile-form-submit" disabled={submitting}>
                {submitting ? 'Posting...' : 'Post Opportunity'}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {feedback && (
        <div className={`opp-feedback opp-feedback--${feedbackType}`}>{feedback}</div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="dir-loading">
          {[1,2,3,4,5,6].map(n => <div key={n} className="dir-skeleton" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="req-empty">
          <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2" opacity="0.35">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <p>No opportunities found{filterSector ? ` in ${filterSector}` : ''}.</p>
        </div>
      ) : (
        <div className="opp-grid">
          {filtered.map((opp) => <OppCard key={opp.id} opp={opp} />)}
        </div>
      )}
    </motion.div>
  );
};

export default OpportunitiesPage;
