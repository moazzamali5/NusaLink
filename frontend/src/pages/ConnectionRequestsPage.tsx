import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { getConnectionRequestsForUser, getIncomingConnectionRequestsForOrg, updateConnectionRequest } from '../firebase';
import { Link } from 'react-router-dom';

interface ConnReq {
  id: string;
  senderUid: string;
  senderEmail: string;
  senderOrgId?: string;
  senderOrgName?: string;
  receiverOrgId: string;
  receiverOrgName?: string;
  note?: string;
  status: 'pending' | 'accepted' | 'declined' | 'cancelled' | 'closed';
  createdAt?: string;
}

const statusStyles: Record<string, { color: string; bg: string; label: string }> = {
  pending:   { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)',   label: 'Pending' },
  accepted:  { color: '#10b981', bg: 'rgba(16,185,129,0.12)',   label: 'Accepted' },
  declined:  { color: '#ef4444', bg: 'rgba(239,68,68,0.12)',    label: 'Declined' },
  cancelled: { color: '#6b7280', bg: 'rgba(107,114,128,0.12)', label: 'Cancelled' },
  closed:    { color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)',   label: 'Closed' },
};

const RequestCard = ({
  req,
  type,
  onAction
}: {
  req: ConnReq;
  type: 'outgoing' | 'incoming';
  onAction: (id: string, status: ConnReq['status']) => void;
}) => {
  const s = statusStyles[req.status] || statusStyles.pending;
  const org = type === 'outgoing' ? req.receiverOrgName || req.receiverOrgId : req.senderOrgName || req.senderEmail;
  const initial = (org || 'O').charAt(0).toUpperCase();

  return (
    <motion.article
      className="req-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -2 }}
    >
      <div className="req-card__header">
        <div className="req-card__avatar">{initial}</div>
        <div className="req-card__meta">
          <div className="req-card__org">{org || 'Unknown Organization'}</div>
          <div className="req-card__direction">
            {type === 'outgoing' ? (
              <><span className="req-card__from">From</span> {req.senderOrgName || 'Your Org'} <span className="req-card__arrow">→</span> {req.receiverOrgName}</>
            ) : (
              <><span className="req-card__from">From</span> {req.senderOrgName || req.senderEmail} <span className="req-card__arrow">→</span> Your Org</>
            )}
          </div>
        </div>
        <div className="req-card__status" style={{ color: s.color, background: s.bg }}>
          {s.label}
        </div>
      </div>

      {req.note && (
        <div className="req-card__note">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" opacity="0.6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
          <span>{req.note}</span>
        </div>
      )}

      <div className="req-card__footer">
        {req.createdAt && (
          <div className="req-card__date">
            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {new Date(req.createdAt).toLocaleDateString()}
          </div>
        )}

        <div className="req-card__actions">
          {type === 'outgoing' && req.status === 'pending' && (
            <button className="req-card__btn req-card__btn--cancel" onClick={() => onAction(req.id, 'cancelled')}>
              Cancel Request
            </button>
          )}
          {type === 'incoming' && req.status === 'pending' && (
            <>
              <button className="req-card__btn req-card__btn--accept" onClick={() => onAction(req.id, 'accepted')}>
                Accept
              </button>
              <button className="req-card__btn req-card__btn--decline" onClick={() => onAction(req.id, 'declined')}>
                Decline
              </button>
            </>
          )}
          {req.status === 'accepted' && type === 'outgoing' && (
            <button className="req-card__btn req-card__btn--close" onClick={() => onAction(req.id, 'closed')}>
              Mark Closed
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const ConnectionRequestsPage = () => {
  const { currentUser } = useAuth();
  const [outgoing, setOutgoing] = useState<ConnReq[]>([]);
  const [incoming, setIncoming] = useState<ConnReq[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'incoming' | 'outgoing'>('incoming');

  useEffect(() => {
    if (!currentUser) { setLoading(false); return; }
    const loadData = async () => {
      setLoading(true);
      try {
        const out = await getConnectionRequestsForUser(currentUser.uid);
        setOutgoing(out as ConnReq[]);
        const orgId = currentUser.organizationId;
        if (orgId) {
          const inc = await getIncomingConnectionRequestsForOrg(orgId);
          setIncoming(inc as ConnReq[]);
        }
      } catch (err: any) {
        setMessage(err?.message || 'Failed to load requests');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [currentUser]);

  const changeStatus = async (id: string, status: ConnReq['status']) => {
    try {
      await updateConnectionRequest(id, status);
      setOutgoing((prev) => prev.map((req) => (req.id === id ? { ...req, status } : req)));
      setIncoming((prev) => prev.map((req) => (req.id === id ? { ...req, status } : req)));
      setMessage('Status updated successfully.');
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) {
      setMessage(err?.message || 'Unable to update status');
    }
  };

  if (!currentUser) {
    return (
      <div className="req-page req-unauthenticated">
        <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2" opacity="0.35">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <h2>Sign in to view your connection requests</h2>
        <Link to="/auth" className="btn-gold">Sign In</Link>
      </div>
    );
  }

  const pendingIncoming = incoming.filter(r => r.status === 'pending').length;
  const pendingOutgoing = outgoing.filter(r => r.status === 'pending').length;
  const activeList = activeTab === 'incoming' ? incoming : outgoing;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="req-page">
      {/* Header */}
      <div className="page-header">
        <div className="page-header__kicker">Networking</div>
        <h1 className="page-header__title">Connection Requests</h1>
        <p className="page-header__sub">
          Manage your incoming and outgoing introduction requests. Admins facilitate approved connections.
        </p>
      </div>

      {/* Stats row */}
      <div className="req-stats">
        <div className="req-stat">
          <div className="req-stat__val">{incoming.length}</div>
          <div className="req-stat__key">Incoming</div>
        </div>
        <div className="req-stat">
          <div className="req-stat__val">{outgoing.length}</div>
          <div className="req-stat__key">Outgoing</div>
        </div>
        <div className="req-stat req-stat--gold">
          <div className="req-stat__val">{pendingIncoming + pendingOutgoing}</div>
          <div className="req-stat__key">Pending</div>
        </div>
        <div className="req-stat">
          <div className="req-stat__val">{[...incoming, ...outgoing].filter(r => r.status === 'accepted').length}</div>
          <div className="req-stat__key">Accepted</div>
        </div>
      </div>

      {message && (
        <motion.div className="req-toast" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          {message}
        </motion.div>
      )}

      {/* Tabs */}
      <div className="req-tabs">
        <button className={`req-tab${activeTab === 'incoming' ? ' req-tab--active' : ''}`} onClick={() => setActiveTab('incoming')}>
          Incoming
          {pendingIncoming > 0 && <span className="req-tab__badge">{pendingIncoming}</span>}
        </button>
        <button className={`req-tab${activeTab === 'outgoing' ? ' req-tab--active' : ''}`} onClick={() => setActiveTab('outgoing')}>
          Outgoing
          {pendingOutgoing > 0 && <span className="req-tab__badge">{pendingOutgoing}</span>}
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="req-loading">
          {[1,2,3].map(n => <div key={n} className="dir-skeleton req-skeleton" />)}
        </div>
      ) : activeList.length === 0 ? (
        <div className="req-empty">
          <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2" opacity="0.35">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <p>No {activeTab} requests yet.</p>
          {activeTab === 'outgoing' && (
            <Link to="/directory" className="btn-gold">Browse Directory</Link>
          )}
        </div>
      ) : (
        <div className="req-list">
          {activeList.map((req) => (
            <RequestCard key={req.id} req={req} type={activeTab} onAction={changeStatus} />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default ConnectionRequestsPage;
