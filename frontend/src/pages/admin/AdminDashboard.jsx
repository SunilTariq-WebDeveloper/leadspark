import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { Badge } from '../../components/common/Badge';
import {
  ShieldAlert,
  Users,
  Building2,
  Ticket,
  Activity,
  Search,
  CheckCircle2,
  AlertTriangle,
  RotateCw,
  Send,
  Loader2,
  X
} from 'lucide-react';

export const AdminDashboard = () => {
  const { user } = useAuthStore();
  const { addToast } = useUIStore();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'users', 'tickets', 'activity'
  const [stats, setStats] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [ticketsList, setTicketsList] = useState([]);
  const [activityLogs, setActivityLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // User search & status toggle
  const [userSearch, setUserSearch] = useState('');
  const [updatingUserId, setUpdatingUserId] = useState(null);

  // Ticket reply modal
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketThread, setTicketThread] = useState([]);
  const [adminReplyText, setAdminReplyText] = useState('');
  const [adminTicketStatus, setAdminTicketStatus] = useState('In Progress');
  const [isReplying, setIsReplying] = useState(false);
  const [isViewingTicketModal, setIsViewingTicketModal] = useState(false);

  useEffect(() => {
    loadAdminData();
  }, [activeTab]);

  const loadAdminData = async () => {
    setIsLoading(true);
    try {
      if (activeTab === 'overview') {
        const s = await adminService.getStats();
        setStats(s);
      } else if (activeTab === 'users') {
        const u = await adminService.getUsers(userSearch);
        setUsersList(u);
      } else if (activeTab === 'tickets') {
        const t = await adminService.getTickets();
        setTicketsList(t);
      } else if (activeTab === 'activity') {
        const a = await adminService.getActivityLogs();
        setActivityLogs(a);
      }
    } catch {
      addToast('Failed to load administrator data.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleUserStatus = async (targetUser) => {
    const nextStatus = !targetUser.is_active;
    const confirmMsg = nextStatus
      ? `Re-activate user ${targetUser.email}?`
      : `Suspend user ${targetUser.email}?`;
    if (!window.confirm(confirmMsg)) return;

    try {
      setUpdatingUserId(targetUser.id);
      await adminService.updateUserStatus(targetUser.id, nextStatus);
      setUsersList((prev) =>
        prev.map((u) => (u.id === targetUser.id ? { ...u, is_active: nextStatus } : u))
      );
      addToast(`User ${nextStatus ? 'activated' : 'suspended'}.`, 'success');
    } catch {
      addToast('Could not update user status.', 'error');
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleOpenTicketThread = async (t) => {
    setSelectedTicket(t);
    setAdminTicketStatus(t.status || 'In Progress');
    try {
      const details = await adminService.getTicketDetails(t.id);
      setTicketThread(details.messages || []);
      setIsViewingTicketModal(true);
    } catch {
      addToast('Could not load ticket details.', 'error');
    }
  };

  const handleSendAdminReply = async (e) => {
    e.preventDefault();
    if (!adminReplyText.trim() || isReplying || !selectedTicket) return;

    try {
      setIsReplying(true);
      await adminService.replyToTicket(selectedTicket.id, adminReplyText.trim(), adminTicketStatus);
      addToast('Reply dispatched and ticket status updated!', 'success');
      setAdminReplyText('');
      // Reload thread
      const details = await adminService.getTicketDetails(selectedTicket.id);
      setTicketThread(details.messages || []);
      // Update list
      setTicketsList((prev) =>
        prev.map((t) => (t.id === selectedTicket.id ? { ...t, status: adminTicketStatus } : t))
      );
    } catch {
      addToast('Failed to send admin reply.', 'error');
    } finally {
      setIsReplying(false);
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center text-xs">
        <ShieldAlert className="w-8 h-8 text-[#DC2626] mx-auto mb-2" />
        <h3 className="font-bold text-sm text-[#DC2626]">Access Denied</h3>
        <p className="text-text-secondary mt-1">Administrator privileges are required to view this console.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div className="rounded-2xl bg-white p-6 border border-border shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              Administration Control Center
            </span>
            <Badge variant="purple">Admin Active</Badge>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
            LeadSpark Platform Management
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Monitor users, manage customer support tickets, and review platform operations.
          </p>
        </div>

        <button
          onClick={loadAdminData}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-semibold text-text-primary hover:bg-slate-50 transition-colors shadow-sm shrink-0"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border bg-white rounded-2xl px-6 pt-3 shadow-card gap-8 text-xs font-bold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'overview'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Overview Stats
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'users'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          User Management
        </button>
        <button
          onClick={() => setActiveTab('tickets')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'tickets'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Support Tickets
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'activity'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Audit Activity Logs
        </button>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <span className="text-xs font-semibold text-text-secondary uppercase">Total Platform Users</span>
              <div className="text-2xl font-bold text-text-primary mt-1">{stats?.total_users ?? 0}</div>
              <span className="text-[11px] text-emerald-600 font-medium">{stats?.active_users ?? 0} active accounts</span>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <span className="text-xs font-semibold text-text-secondary uppercase">Saved Pipeline Leads</span>
              <div className="text-2xl font-bold text-primary mt-1">{stats?.total_leads_saved ?? 0}</div>
              <span className="text-[11px] text-text-muted">Total leads organized</span>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <span className="text-xs font-semibold text-text-secondary uppercase">Platform Searches</span>
              <div className="text-2xl font-bold text-indigo-600 mt-1">{stats?.total_searches_performed ?? 0}</div>
              <span className="text-[11px] text-text-muted">Location discovery runs</span>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <span className="text-xs font-semibold text-text-secondary uppercase">Open Support Tickets</span>
              <div className="text-2xl font-bold text-amber-600 mt-1">{stats?.open_tickets ?? 0}</div>
              <span className="text-[11px] text-text-muted">of {stats?.total_tickets ?? 0} total tickets</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Users Management */}
      {activeTab === 'users' && (
        <div className="rounded-2xl border border-border bg-white shadow-card overflow-hidden space-y-4 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-xs text-text-primary">All Registered Users ({usersList.length})</h3>
            <div className="relative min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && loadAdminData()}
                placeholder="Search user by name, email..."
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-1.5 pl-8 pr-3 text-xs text-text-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-text-secondary uppercase font-semibold border-b border-border">
                <tr>
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Saved Leads</th>
                  <th className="py-3 px-4">Searches</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4">
                      <div className="font-bold text-text-primary">{u.full_name}</div>
                      <div className="text-[11px] text-text-secondary">{u.email}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full font-semibold text-[10px] ${u.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-text-primary">{u.saved_leads_count || 0}</td>
                    <td className="py-3 px-4 font-semibold text-text-primary">{u.searches_count || 0}</td>
                    <td className="py-3 px-4">
                      <Badge variant={u.is_active ? 'green' : 'red'}>
                        {u.is_active ? 'Active' : 'Suspended'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {u.id !== user.id && (
                        <button
                          onClick={() => handleToggleUserStatus(u)}
                          disabled={updatingUserId === u.id}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                            u.is_active
                              ? 'bg-rose-50 text-[#DC2626] hover:bg-rose-100'
                              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          }`}
                        >
                          {u.is_active ? 'Suspend' : 'Activate'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Tickets Management */}
      {activeTab === 'tickets' && (
        <div className="rounded-2xl border border-border bg-white shadow-card overflow-hidden">
          <div className="p-4 border-b border-border bg-[#F8FAFC]">
            <h3 className="font-bold text-xs text-text-primary">Customer Support Queue</h3>
          </div>

          <div className="divide-y divide-border">
            {ticketsList.map((t) => (
              <div key={t.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-primary">{t.ticket_code}</span>
                    <span className="font-bold text-xs text-text-primary">{t.subject}</span>
                    <Badge variant={t.status === 'Resolved' ? 'green' : t.status === 'In Progress' ? 'blue' : 'gray'}>
                      {t.status}
                    </Badge>
                  </div>
                  <div className="text-[11px] text-text-secondary mt-1 flex items-center gap-3">
                    <span>User: <strong>{t.user_name}</strong> ({t.user_email})</span>
                    <span>•</span>
                    <span>Category: {t.category}</span>
                    <span>•</span>
                    <span>Priority: {t.priority}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenTicketThread(t)}
                  className="rounded-xl bg-primary px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
                >
                  Manage & Reply
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Activity Logs */}
      {activeTab === 'activity' && (
        <div className="rounded-2xl border border-border bg-white shadow-card overflow-hidden">
          <div className="p-4 border-b border-border bg-[#F8FAFC]">
            <h3 className="font-bold text-xs text-text-primary">Platform Audit Trail</h3>
          </div>
          <div className="divide-y divide-border">
            {activityLogs.map((log) => (
              <div key={log.id} className="p-3.5 flex items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-text-primary mr-2">[{log.action}]</span>
                  <span className="text-text-secondary">{log.details}</span>
                  {log.user_email && (
                    <span className="text-text-muted text-[11px] ml-2">by {log.user_email}</span>
                  )}
                </div>
                <span className="text-[11px] text-text-muted shrink-0">
                  {log.created_at ? new Date(log.created_at).toLocaleString() : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Admin Ticket Reply Modal */}
      {isViewingTicketModal && selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-modal border border-border overflow-hidden max-h-[85vh] flex flex-col">
            <div className="p-4 border-b border-border bg-[#F8FAFC] flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-primary">{selectedTicket.ticket_code}</span>
                  <span className="font-bold text-sm text-text-primary">{selectedTicket.subject}</span>
                </div>
                <span className="text-[11px] text-text-secondary">
                  Customer: {selectedTicket.user_name} ({selectedTicket.user_email})
                </span>
              </div>
              <button onClick={() => setIsViewingTicketModal(false)} className="text-text-muted hover:text-text-primary">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {ticketThread.map((msg) => {
                const isAdmin = msg.sender_role === 'admin';
                return (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-xl border text-xs space-y-1 ${
                      isAdmin ? 'bg-blue-50/70 border-blue-200 ml-6' : 'bg-white border-border mr-6'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold text-[11px]">
                      <span>{isAdmin ? '🛡️ Admin Reply' : msg.sender_name}</span>
                      <span className="text-text-muted font-normal">{new Date(msg.created_at).toLocaleString()}</span>
                    </div>
                    <p className="text-text-primary whitespace-pre-line">{msg.message}</p>
                  </div>
                );
              })}
            </div>

            {/* Admin Reply Input */}
            <form onSubmit={handleSendAdminReply} className="p-4 border-t border-border bg-white space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-text-secondary">Update Status:</span>
                <select
                  value={adminTicketStatus}
                  onChange={(e) => setAdminTicketStatus(e.target.value)}
                  className="rounded-lg border border-border bg-[#F8FAFC] py-1 px-2.5 text-xs text-text-primary focus:outline-none"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={adminReplyText}
                  onChange={(e) => setAdminReplyText(e.target.value)}
                  placeholder="Type official admin reply to customer..."
                  className="flex-1 rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isReplying || !adminReplyText.trim()}
                  className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-dark transition-colors disabled:opacity-50 shrink-0"
                >
                  {isReplying ? 'Sending...' : 'Send Reply'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
