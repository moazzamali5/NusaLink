import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { getApprovedOrganizations, getPendingOrganizations, updateOrganizationStatus, getAllUsers, updateUserRole, logAdminAction, getAdminActivity, getAllConnectionRequests, updateConnectionRequest, seedMockOrganizations, deleteMockOrganizations } from '../firebase';

interface Org { id: string; name: string; status: string; country?: string; sector?: string; type?: string; offerings?: string; needs?: string; ownerEmail?: string; createdAt?: string; updatedAt?: string; }
interface RequestItem { id: string; senderUid?: string; senderEmail?: string | null; senderOrgId?: string; senderOrgName?: string; receiverOrgId?: string; receiverOrgName?: string; note?: string; status: 'pending' | 'accepted' | 'declined' | 'cancelled' | 'closed'; createdAt?: string; updatedAt?: string; }
interface UserItem { id: string; email: string; name?: string; role?: string; }
interface ActivityItem { id: string; actorUid: string; actorEmail?: string | null; action: string; target: string; details?: string; createdAt: any; }

type TabId = 'dashboard' | 'organizations' | 'requests' | 'users' | 'activity';

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
  { id: 'organizations', label: 'Organizations', icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg> },
  { id: 'requests', label: 'Requests', icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg> },
  { id: 'users', label: 'Users', icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg> },
  { id: 'activity', label: 'Activity', icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg> },
];

const statusBadge = (status: string) => {
  const map: Record<string, { color: string; bg: string }> = {
    pending:       { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
    submitted:     { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
    'under review':{ color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
    approved:      { color: '#10b981', bg: 'rgba(16,185,129,0.15)' },
    rejected:      { color: '#ef4444', bg: 'rgba(239,68,68,0.15)'  },
    suspended:     { color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)' },
    accepted:      { color: '#10b981', bg: 'rgba(16,185,129,0.15)' },
    declined:      { color: '#ef4444', bg: 'rgba(239,68,68,0.15)'  },
    closed:        { color: '#6b7280', bg: 'rgba(107,114,128,0.15)'},
  };
  const cfg = map[status?.toLowerCase()] || { color: '#9ca3af', bg: 'rgba(156,163,175,0.15)' };
  return (
    <span className="admin-badge" style={{ color: cfg.color, background: cfg.bg }}>
      {status}
    </span>
  );
};

const AdminDashboard = () => {
  const [pending, setPending] = useState<Org[]>([]);
  const [approvedCount, setApprovedCount] = useState(0);
  const [allUsers, setAllUsers] = useState<UserItem[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [selectedOrg, setSelectedOrg] = useState<Org | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [seedStatus, setSeedStatus] = useState('');
  const [seeding, setSeeding] = useState(false);
  const { currentUser } = useAuth();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [pendingData, approvedData, users, activityData, requestData] = await Promise.all([
          getPendingOrganizations(), getApprovedOrganizations(), getAllUsers(), getAdminActivity(20), getAllConnectionRequests()
        ]);
        setPending(pendingData as Org[]);
        setApprovedCount(approvedData.length);
        setAllUsers(users as UserItem[]);
        setActivities(activityData as ActivityItem[]);
        setRequests(requestData as RequestItem[]);
      } catch (err: any) {
        setError(err?.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const logAction = async (action: string, target: string, details: string) => {
    if (!currentUser) return;
    const entry: ActivityItem = {
      id: `${Date.now()}-${target}`,
      actorUid: currentUser.uid,
      actorEmail: currentUser.email,
      action, target, details,
      createdAt: new Date().toISOString()
    };
    await logAdminAction(currentUser.uid, currentUser.email, action, target, details);
    setActivities(prev => [entry, ...prev].slice(0, 20));
  };

  const onOrgStatus = async (id: string, status: string) => {
    try {
      await updateOrganizationStatus(id, status);
      setPending(prev => prev.filter(o => o.id !== id));
      if (status === 'approved') setApprovedCount(prev => prev + 1);
      await logAction('organization_status_update', id, `set status to ${status}`);
    } catch (err: any) { setError(err?.message || 'Failed'); }
  };

  const onReqStatus = async (id: string, status: RequestItem['status']) => {
    try {
      await updateConnectionRequest(id, status);
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
      await logAction('connection_request_update', id, `set status to ${status}`);
    } catch (err: any) { setError(err?.message || 'Failed'); }
  };

  const onToggleUserRole = async (userId: string, currentRole: string | undefined) => {
    if (!currentUser || currentUser.role !== 'super-admin') { setError('Only super-admin can change roles.'); return; }
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    try {
      await updateUserRole(userId, newRole as any);
      setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
      await logAction('user_role_update', userId, `set role to ${newRole}`);
    } catch (err: any) { setError(err?.message || 'Failed'); }
  };

  const onSeedMockData = async () => {
    if (!window.confirm('This will add 18 mock organizations to Firestore as approved. Continue?')) return;
    setSeeding(true); setSeedStatus('');
    try {
      const added = await seedMockOrganizations();
      const count = added.length;
      setApprovedCount(prev => prev + count);
      setSeedStatus(count > 0 ? `✓ Added ${count} mock organization${count !== 1 ? 's' : ''} to the directory.` : '✓ All mock organizations already exist — nothing added.');
      await logAction('seed_mock_data', 'organizations', `Added ${count} mock orgs`);
    } catch (err: any) {
      setSeedStatus('Error: ' + (err?.message || 'Seed failed'));
    } finally {
      setSeeding(false);
    }
  };

  const onDeleteMockData = async () => {
    if (!window.confirm('This will permanently delete all mock organizations. Continue?')) return;
    setSeeding(true); setSeedStatus('');
    try {
      const count = await deleteMockOrganizations();
      setApprovedCount(prev => Math.max(0, prev - count));
      setSeedStatus(`✓ Removed ${count} mock organization${count !== 1 ? 's' : ''}.`);
      await logAction('delete_mock_data', 'organizations', `Removed ${count} mock orgs`);
    } catch (err: any) {
      setSeedStatus('Error: ' + (err?.message || 'Delete failed'));
    } finally {
      setSeeding(false);
    }
  };

  const pendingReqs = requests.filter(r => r.status === 'pending').length;

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="admin-v2">
      {/* Header */}
      <div className="page-header">
        <div className="page-header__kicker">Administration</div>
        <h1 className="page-header__title">Admin Dashboard</h1>
        <p className="page-header__sub">
          Monitor organizations, manage connection requests, and audit platform activity.
          Logged in as <strong>{currentUser?.email}</strong> ({currentUser?.role}).
        </p>
      </div>

      {error && <div className="admin-error" onClick={() => setError('')}>{error} <span>✕</span></div>}

      {/* Stats overview */}
      <div className="admin-stats">
        {[
          { label: 'Pending Review', val: pending.length, color: '#f59e0b', icon: '⏳', tab: 'organizations' as TabId },
          { label: 'Approved Orgs', val: approvedCount, color: '#10b981', icon: '✓', tab: 'organizations' as TabId },
          { label: 'Pending Requests', val: pendingReqs, color: '#c7ad6e', icon: '💬', tab: 'requests' as TabId },
          { label: 'Total Users', val: allUsers.length, color: '#4f8ef7', icon: '👤', tab: 'users' as TabId },
        ].map((s, i) => (
          <motion.button
            key={s.label}
            className="admin-stat-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => setActiveTab(s.tab)}
          >
            <div className="admin-stat-card__icon" style={{ color: s.color, background: `${s.color}18` }}>{s.icon}</div>
            <div className="admin-stat-card__val" style={{ color: s.color }}>{loading ? '—' : s.val}</div>
            <div className="admin-stat-card__label">{s.label}</div>
          </motion.button>
        ))}
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`admin-tab${activeTab === tab.id ? ' admin-tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            {tab.label}
            {tab.id === 'organizations' && pending.length > 0 && <span className="admin-tab__badge">{pending.length}</span>}
            {tab.id === 'requests' && pendingReqs > 0 && <span className="admin-tab__badge">{pendingReqs}</span>}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="admin-tab-content">
        {/* Dashboard overview */}
        {activeTab === 'dashboard' && (
          <div className="admin-dashboard-overview">
            <h2 className="admin-section-title">Platform Overview</h2>
            <div className="admin-overview-grid">
              {[
                { label: 'Total Users', val: allUsers.length, desc: 'Registered accounts' },
                { label: 'Pending Approvals', val: pending.length, desc: 'Organizations awaiting review' },
                { label: 'Approved Organizations', val: approvedCount, desc: 'Live in directory' },
                { label: 'Total Requests', val: requests.length, desc: 'Connection requests sent' },
                { label: 'Accepted Requests', val: requests.filter(r => r.status === 'accepted').length, desc: 'Successful introductions' },
                { label: 'Activity Entries', val: activities.length, desc: 'Admin actions logged' },
              ].map(m => (
                <div key={m.label} className="admin-metric">
                  <div className="admin-metric__val">{loading ? '—' : m.val}</div>
                  <div className="admin-metric__label">{m.label}</div>
                  <div className="admin-metric__desc">{m.desc}</div>
                </div>
              ))}
            </div>

            {pending.length > 0 && (
              <div style={{ marginTop: '2rem' }}>
                <h3 className="admin-section-title" style={{ fontSize: '1.1rem' }}>
                  Requires Attention
                  <span className="admin-tab__badge" style={{ marginLeft: '8px' }}>{pending.length}</span>
                </h3>
                <div className="admin-quick-list">
                  {pending.slice(0, 3).map(org => (
                    <div key={org.id} className="admin-quick-item" onClick={() => { setSelectedOrg(org); setActiveTab('organizations'); }}>
                      <div className="admin-quick-item__avatar">{(org.name || 'O').charAt(0).toUpperCase()}</div>
                      <div className="admin-quick-item__body">
                        <div className="admin-quick-item__name">{org.name}</div>
                        <div className="admin-quick-item__sub">{org.sector} · {org.country}</div>
                      </div>
                      {statusBadge(org.status)}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentUser?.role === 'super-admin' && (
              <div className="admin-seed-panel">
                <div className="admin-seed-panel__head">
                  <div>
                    <h3 className="admin-seed-panel__title">Demo Data</h3>
                    <p className="admin-seed-panel__sub">Populate the directory with 18 mock organizations for demonstration purposes.</p>
                  </div>
                </div>
                <div className="admin-seed-panel__actions">
                  <button className="admin-seed-btn admin-seed-btn--add" onClick={onSeedMockData} disabled={seeding}>
                    {seeding ? 'Working...' : '+ Seed Mock Organizations'}
                  </button>
                  <button className="admin-seed-btn admin-seed-btn--remove" onClick={onDeleteMockData} disabled={seeding}>
                    Remove Mock Data
                  </button>
                </div>
                {seedStatus && <p className="admin-seed-panel__status">{seedStatus}</p>}
              </div>
            )}
          </div>
        )}

        {/* Organizations */}
        {activeTab === 'organizations' && (
          <div>
            <h2 className="admin-section-title">Organization Approvals</h2>
            {loading && <p className="admin-loading">Loading...</p>}
            {pending.length === 0 && !loading ? (
              <div className="admin-empty">
                <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2" opacity="0.3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>No pending organizations. All caught up!</p>
              </div>
            ) : (
              <div className="admin-org-grid">
                {pending.map((org, i) => (
                  <motion.article
                    key={org.id}
                    className="admin-org-card"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => setSelectedOrg(org)}
                  >
                    <div className="admin-org-card__avatar">{(org.name || 'O').charAt(0).toUpperCase()}</div>
                    <div className="admin-org-card__body">
                      <h3 className="admin-org-card__name">{org.name || '(Unnamed)'}</h3>
                      <div className="admin-org-card__meta">
                        {org.sector && <span>{org.sector}</span>}
                        {org.country && <span>{org.country}</span>}
                        {org.type && <span>{org.type}</span>}
                      </div>
                      {statusBadge(org.status)}
                    </div>
                    <div className="admin-org-card__hint">Click to review</div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Requests */}
        {activeTab === 'requests' && (
          <div>
            <h2 className="admin-section-title">Connection Request Moderation</h2>
            {requests.length === 0 ? (
              <div className="admin-empty"><p>No connection requests yet.</p></div>
            ) : (
              <div className="admin-req-list">
                {requests.map((req, i) => (
                  <motion.article
                    key={req.id}
                    className="admin-req-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="admin-req-card__top">
                      <div className="admin-req-card__orgs">
                        <span className="admin-req-card__org">{req.senderOrgName || req.senderEmail || 'Unknown'}</span>
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                        <span className="admin-req-card__org">{req.receiverOrgName || req.receiverOrgId}</span>
                      </div>
                      {statusBadge(req.status)}
                    </div>
                    {req.note && <p className="admin-req-card__note">{req.note}</p>}
                    {req.createdAt && <div className="admin-req-card__date">{new Date(req.createdAt).toLocaleString()}</div>}
                    <div className="admin-req-card__actions">
                      {req.status === 'pending' && (
                        <>
                          <button className="admin-action-btn admin-action-btn--approve" onClick={() => onReqStatus(req.id, 'accepted')}>Accept</button>
                          <button className="admin-action-btn admin-action-btn--reject" onClick={() => onReqStatus(req.id, 'declined')}>Decline</button>
                        </>
                      )}
                      {req.status === 'accepted' && (
                        <button className="admin-action-btn admin-action-btn--neutral" onClick={() => onReqStatus(req.id, 'closed')}>Close</button>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Users */}
        {activeTab === 'users' && (
          <div>
            <h2 className="admin-section-title">User Role Management</h2>
            {allUsers.length === 0 ? (
              <div className="admin-empty"><p>No registered users found.</p></div>
            ) : (
              <div className="admin-user-grid">
                {allUsers.map((u, i) => (
                  <motion.article
                    key={u.id}
                    className="admin-user-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="admin-user-card__avatar">{(u.name || u.email || 'U').charAt(0).toUpperCase()}</div>
                    <div className="admin-user-card__info">
                      <div className="admin-user-card__name">{u.name || 'Unnamed User'}</div>
                      <div className="admin-user-card__email">{u.email}</div>
                      <div className="admin-user-card__role">{statusBadge(u.role || 'user')}</div>
                    </div>
                    {currentUser?.role === 'super-admin' && u.role !== 'super-admin' && (
                      <button
                        className="admin-user-card__toggle"
                        onClick={() => onToggleUserRole(u.id, u.role)}
                      >
                        {u.role === 'admin' ? 'Demote' : 'Make Admin'}
                      </button>
                    )}
                    {u.role === 'super-admin' && <span className="admin-user-card__super">Super-Admin</span>}
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Activity */}
        {activeTab === 'activity' && (
          <div>
            <h2 className="admin-section-title">Admin Activity Log</h2>
            {activities.length === 0 ? (
              <div className="admin-empty"><p>No activity recorded yet.</p></div>
            ) : (
              <div className="admin-activity-list">
                {activities.map((a) => (
                  <div key={a.id} className="admin-activity-item">
                    <div className="admin-activity-item__dot" />
                    <div className="admin-activity-item__body">
                      <div className="admin-activity-item__action">{a.action.replace(/_/g, ' ')}</div>
                      <div className="admin-activity-item__detail">{a.details || a.target}</div>
                      <div className="admin-activity-item__meta">
                        {a.actorEmail || a.actorUid} · {a.createdAt?.toDate ? a.createdAt.toDate().toLocaleString() : new Date(a.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Org detail modal */}
      <AnimatePresence>
        {selectedOrg && (
          <motion.div
            className="dir-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOrg(null)}
          >
            <motion.div
              className="dir-modal admin-detail-modal"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dir-modal__header">
                <div className="admin-detail-modal__avatar">{(selectedOrg.name || 'O').charAt(0).toUpperCase()}</div>
                <div>
                  <h2 className="dir-modal__name">{selectedOrg.name || '(Unnamed Organization)'}</h2>
                  <div className="dir-modal__tags">{statusBadge(selectedOrg.status)}</div>
                </div>
                <button className="dir-modal__close" onClick={() => setSelectedOrg(null)} aria-label="Close">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>

              <div className="dir-modal__body">
                <div className="admin-detail-grid">
                  {[
                    { label: 'Type', val: selectedOrg.type },
                    { label: 'Country', val: selectedOrg.country },
                    { label: 'Sector', val: selectedOrg.sector },
                    { label: 'Owner Email', val: selectedOrg.ownerEmail },
                    { label: 'Submitted', val: selectedOrg.createdAt ? new Date(selectedOrg.createdAt).toLocaleDateString() : '—' },
                    { label: 'Last Updated', val: selectedOrg.updatedAt ? new Date(selectedOrg.updatedAt).toLocaleDateString() : '—' },
                  ].map(f => (
                    <div key={f.label} className="admin-detail-field">
                      <span className="admin-detail-field__label">{f.label}</span>
                      <span className="admin-detail-field__val">{f.val || '—'}</span>
                    </div>
                  ))}
                </div>

                {selectedOrg.offerings && (
                  <div className="dir-modal__section">
                    <div className="dir-modal__section-label">Offerings</div>
                    <p className="dir-modal__section-text">{selectedOrg.offerings}</p>
                  </div>
                )}
                {selectedOrg.needs && (
                  <div className="dir-modal__section">
                    <div className="dir-modal__section-label">Needs</div>
                    <p className="dir-modal__section-text">{selectedOrg.needs}</p>
                  </div>
                )}

                <div className="admin-modal-actions">
                  <motion.button className="admin-action-btn admin-action-btn--approve admin-action-btn--lg" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => { onOrgStatus(selectedOrg.id, 'approved'); setSelectedOrg(null); }}>
                    ✓ Approve
                  </motion.button>
                  <motion.button className="admin-action-btn admin-action-btn--reject admin-action-btn--lg" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => { onOrgStatus(selectedOrg.id, 'rejected'); setSelectedOrg(null); }}>
                    ✕ Reject
                  </motion.button>
                  <motion.button className="admin-action-btn admin-action-btn--suspend admin-action-btn--lg" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => { onOrgStatus(selectedOrg.id, 'suspended'); setSelectedOrg(null); }}>
                    ⏸ Suspend
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminDashboard;
