import { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getApprovedOrganizations, getOrganizationByUser, getOrganizationById, submitConnectionRequest, getActiveConnectionRequestBetween } from '../firebase';
import { useAuth } from '../context/AuthContext';

interface Organization {
  id: string;
  name: string;
  country: string;
  sector: string;
  stage: string;
  status: 'approved' | 'pending' | 'rejected' | 'submitted' | 'under review' | 'suspended';
  needs?: string;
  offerings?: string;
  keyNeeds?: string;
  keyOffers?: string;
  ownerEmail?: string;
  createdAt?: string;
  updatedAt?: string;
}

const orgColors = ['#c7ad6e', '#4f8ef7', '#6e9f5e', '#c76e8a', '#7e6ec7', '#6ec7b8'];
const getColor = (name: string) => orgColors[name.charCodeAt(0) % orgColors.length];

const OrgCard = ({ org, onSelect }: { org: Organization; onSelect: (o: Organization) => void }) => {
  const color = getColor(org.name);
  return (
    <motion.article
      className="dir-card"
      whileHover={{ y: -4, boxShadow: '0 24px 56px rgba(0,0,0,0.35)' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="dir-card__header">
        <div className="dir-card__avatar" style={{ background: `${color}22`, border: `1.5px solid ${color}44` }}>
          <span style={{ color }}>{(org.name || 'O').charAt(0).toUpperCase()}</span>
        </div>
        <div className="dir-card__meta">
          <h3 className="dir-card__name">{org.name}</h3>
          <div className="dir-card__tags">
            <span className="dir-card__tag">{org.sector || 'N/A'}</span>
            <span className="dir-card__tag dir-card__tag--country">
              <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {org.country}
            </span>
            {org.stage && <span className="dir-card__tag">{org.stage}</span>}
          </div>
        </div>
      </div>
      <div className="dir-card__body">
        {(org.keyOffers || org.offerings) && (
          <div className="dir-card__detail">
            <span className="dir-card__detail-label">Offers</span>
            <span className="dir-card__detail-val">{(org.keyOffers || org.offerings || '').slice(0, 80)}{(org.keyOffers || org.offerings || '').length > 80 ? '…' : ''}</span>
          </div>
        )}
        {(org.keyNeeds || org.needs) && (
          <div className="dir-card__detail">
            <span className="dir-card__detail-label">Needs</span>
            <span className="dir-card__detail-val">{(org.keyNeeds || org.needs || '').slice(0, 80)}{(org.keyNeeds || org.needs || '').length > 80 ? '…' : ''}</span>
          </div>
        )}
      </div>
      <div className="dir-card__footer">
        <div className="dir-card__status">
          <span className="dir-card__verified-dot" />
          Verified
        </div>
        <button className="dir-card__btn" onClick={() => onSelect(org)}>
          View &amp; Connect
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </motion.article>
  );
};

const DirectoryPage = () => {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [userOrg, setUserOrg] = useState<Organization | null>(null);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { currentUser } = useAuth();
  const [country, setCountry] = useState('');
  const [sector, setSector] = useState('');
  const [search, setSearch] = useState('');
  const [requestNote, setRequestNote] = useState('');
  const [requestMessage, setRequestMessage] = useState('');
  const [requesting, setRequesting] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);
  const [duplicateRequest, setDuplicateRequest] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'suggested'>('all');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getApprovedOrganizations();
        setOrgs(data as Organization[]);
        if (currentUser) {
          const myOrgs = await getOrganizationByUser(currentUser.uid);
          const approvedOrg = (myOrgs as Organization[]).find((org) => org.status === 'approved');
          if (approvedOrg) {
            setUserOrg(approvedOrg);
          } else if (currentUser.organizationId) {
            const org = await getOrganizationById(currentUser.organizationId);
            if (org && (org as Organization).status === 'approved') {
              setUserOrg(org as Organization);
            }
          }
        }
      } catch (err: any) {
        setError(err?.message ?? 'Could not load organizations');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentUser]);

  const filtered = useMemo(() => {
    return orgs.filter((org) => {
      const matchesCountry = !country || org.country.toLowerCase().includes(country.toLowerCase());
      const matchesSector = !sector || org.sector.toLowerCase().includes(sector.toLowerCase());
      const matchesSearch = !search || [org.name, org.needs || '', org.offerings || '', org.keyNeeds || '', org.keyOffers || ''].some((text) => text.toLowerCase().includes(search.toLowerCase()));
      return matchesCountry && matchesSector && matchesSearch;
    });
  }, [orgs, country, sector, search]);

  const suggestions = useMemo(() => {
    if (!userOrg) return [];
    const scoreOrg = (org: Organization) => {
      let score = 0;
      if (org.country === userOrg.country) score += 15;
      if (org.sector === userOrg.sector) score += 25;
      if (org.status === 'approved') score += 10;
      if (userOrg.needs && org.offerings && org.offerings.toLowerCase().includes(userOrg.needs.toLowerCase())) score += 30;
      if (userOrg.offerings && org.needs && org.needs.toLowerCase().includes(userOrg.offerings.toLowerCase())) score += 30;
      if (org.id === userOrg.id) score = -1;
      return score;
    };
    return orgs.map((org) => ({ org, score: scoreOrg(org) })).filter((e) => e.score > 0).sort((a, b) => b.score - a.score).slice(0, 6);
  }, [userOrg, orgs]);

  const requestIntro = async (targetOrgId: string) => {
    if (!currentUser) { setRequestMessage('Please login before sending connection requests.'); return; }
    if (!userOrg || userOrg.status !== 'approved') { setRequestMessage('Please submit and get your organization approved first.'); return; }
    if (userOrg.id === targetOrgId) { setRequestMessage('You cannot request an introduction to your own organization.'); return; }
    setRequesting(true);
    setRequestMessage('');
    try {
      const existing = await getActiveConnectionRequestBetween(userOrg.id, targetOrgId);
      if (existing.length > 0) {
        setDuplicateRequest(`A request already exists with status '${(existing[0] as any).status}'.`);
        setRequesting(false);
        return;
      }
      await submitConnectionRequest({
        senderUid: currentUser.uid,
        senderEmail: currentUser.email,
        senderOrgId: userOrg.id,
        senderOrgName: userOrg.name,
        receiverOrgId: targetOrgId,
        receiverOrgName: orgs.find((o) => o.id === targetOrgId)?.name || '',
        note: requestNote,
        status: 'pending'
      });
      setRequestSuccess(true);
      setRequestMessage('Connection request sent successfully!');
      setDuplicateRequest(null);
      setRequestNote('');
    } catch (err: any) {
      setRequestMessage('Failed: ' + (err?.message ?? 'Unknown error'));
    } finally {
      setRequesting(false);
    }
  };

  const displayList = activeTab === 'suggested' ? suggestions.map(e => e.org) : filtered;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dir-page">
      {/* Page header */}
      <div className="page-header">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="page-header__kicker">Business Directory</div>
          <h1 className="page-header__title">Discover Verified Organizations</h1>
          <p className="page-header__sub">
            Browse {orgs.length} admin-vetted businesses across the ASEAN corridor.
            {userOrg ? ` Personalized matches for ${userOrg.name} are available below.` : ' Log in and get approved to see personalized suggestions.'}
          </p>
        </motion.div>
      </div>

      {/* Search & Filters */}
      <div className="dir-filters">
        <div className="dir-filters__search">
          <svg className="dir-filters__search-icon" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            className="dir-filters__input dir-filters__input--search"
            placeholder="Search by name, needs, or offerings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="dir-filters__row">
          <div className="dir-filters__field">
            <label className="dir-filters__label">Country</label>
            <input className="dir-filters__input" placeholder="Filter by country..." value={country} onChange={(e) => setCountry(e.target.value)} />
          </div>
          <div className="dir-filters__field">
            <label className="dir-filters__label">Sector</label>
            <input className="dir-filters__input" placeholder="Filter by sector..." value={sector} onChange={(e) => setSector(e.target.value)} />
          </div>
          {(country || sector || search) && (
            <button className="dir-filters__clear" onClick={() => { setCountry(''); setSector(''); setSearch(''); }}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      {userOrg && suggestions.length > 0 && (
        <div className="dir-tabs">
          <button className={`dir-tab${activeTab === 'all' ? ' dir-tab--active' : ''}`} onClick={() => setActiveTab('all')}>
            All Organizations
            <span className="dir-tab__count">{filtered.length}</span>
          </button>
          <button className={`dir-tab${activeTab === 'suggested' ? ' dir-tab--active' : ''}`} onClick={() => setActiveTab('suggested')}>
            Suggested Matches
            <span className="dir-tab__count dir-tab__count--gold">{suggestions.length}</span>
          </button>
        </div>
      )}

      {error && <div className="dir-error">{error}</div>}

      {/* Grid */}
      {loading ? (
        <div className="dir-loading">
          {[1,2,3,4,5,6].map(n => <div key={n} className="dir-skeleton" />)}
        </div>
      ) : (
        <div className="dir-grid">
          {displayList.length === 0 ? (
            <div className="dir-empty">
              <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2" opacity="0.4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <p>No organizations found for this query.</p>
            </div>
          ) : (
            displayList.map((org) => (
              <OrgCard key={org.id} org={org} onSelect={setSelectedOrg} />
            ))
          )}
        </div>
      )}

      {/* Detail modal */}
      <AnimatePresence>
        {selectedOrg && (
          <motion.div
            className="dir-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setSelectedOrg(null); setRequestSuccess(false); setRequestMessage(''); setDuplicateRequest(null); }}
          >
            <motion.div
              className="dir-modal"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dir-modal__header">
                <div className="dir-modal__avatar" style={{ background: `${getColor(selectedOrg.name)}22`, border: `2px solid ${getColor(selectedOrg.name)}44` }}>
                  <span style={{ color: getColor(selectedOrg.name) }}>{selectedOrg.name.charAt(0)}</span>
                </div>
                <div>
                  <h2 className="dir-modal__name">{selectedOrg.name}</h2>
                  <div className="dir-modal__tags">
                    <span className="dir-card__tag">{selectedOrg.sector}</span>
                    <span className="dir-card__tag dir-card__tag--country">{selectedOrg.country}</span>
                    {selectedOrg.stage && <span className="dir-card__tag">{selectedOrg.stage}</span>}
                  </div>
                </div>
                <button className="dir-modal__close" onClick={() => { setSelectedOrg(null); setRequestSuccess(false); setRequestMessage(''); setDuplicateRequest(null); }} aria-label="Close">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="dir-modal__body">
                {(selectedOrg.keyOffers || selectedOrg.offerings) && (
                  <div className="dir-modal__section">
                    <div className="dir-modal__section-label">What they offer</div>
                    <p className="dir-modal__section-text">{selectedOrg.keyOffers || selectedOrg.offerings}</p>
                  </div>
                )}
                {(selectedOrg.keyNeeds || selectedOrg.needs) && (
                  <div className="dir-modal__section">
                    <div className="dir-modal__section-label">What they need</div>
                    <p className="dir-modal__section-text">{selectedOrg.keyNeeds || selectedOrg.needs}</p>
                  </div>
                )}

                {!requestSuccess ? (
                  <div className="dir-modal__request">
                    <div className="dir-modal__section-label">Send Introduction Request</div>
                    {duplicateRequest ? (
                      <div className="dir-modal__duplicate">{duplicateRequest}</div>
                    ) : (
                      <>
                        <textarea
                          className="dir-modal__textarea"
                          rows={3}
                          placeholder="Write a brief note explaining why you'd like to connect..."
                          value={requestNote}
                          onChange={(e) => setRequestNote(e.target.value)}
                        />
                        <div className="dir-modal__actions">
                          <button className="dir-modal__send" disabled={requesting} onClick={() => requestIntro(selectedOrg.id)}>
                            {requesting ? 'Sending...' : 'Send Request'}
                          </button>
                          <button className="dir-modal__cancel" onClick={() => { setSelectedOrg(null); setRequestMessage(''); }}>
                            Cancel
                          </button>
                        </div>
                        {requestMessage && <p className="dir-modal__feedback">{requestMessage}</p>}
                      </>
                    )}
                  </div>
                ) : (
                  <div className="dir-modal__success">
                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#10b981" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p>Request sent successfully! Admins will facilitate the introduction.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DirectoryPage;
