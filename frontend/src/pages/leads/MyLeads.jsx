import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { leadService } from '../../services/leadService';
import { exportService } from '../../services/exportService';
import { useUIStore } from '../../store/uiStore';
import { useLeadStore } from '../../store/leadStore';
import { Badge } from '../../components/common/Badge';
import { BusinessDetailsModal } from '../../components/leads/BusinessDetailsModal';
import { LeadAnalysisModal } from '../../components/leads/LeadAnalysisModal';
import { OutreachModal } from '../../components/leads/OutreachModal';
import { 
  BookmarkCheck, 
  Search, 
  Trash2, 
  Download, 
  Edit3, 
  Bot, 
  Mail, 
  Tag, 
  Check, 
  X, 
  Loader2, 
  RefreshCw,
  ArrowRight
} from 'lucide-react';

export const MyLeads = () => {
  const navigate = useNavigate();
  const [savedLeads, setSavedLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [websiteFilter, setWebsiteFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Status editing
  const [editingLeadId, setEditingLeadId] = useState(null);
  const [editStatus, setEditStatus] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editTags, setEditTags] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [verifyingId, setVerifyingId] = useState(null);

  const { openDetailsModal, openAnalysisModal, openOutreachModal } = useLeadStore();
  const { addToast } = useUIStore();

  const statuses = ['New', 'Contacted', 'Interested', 'Follow-up', 'Converted', 'Not Interested'];

  useEffect(() => {
    fetchSavedLeads();
  }, []);

  const fetchSavedLeads = async () => {
    try {
      setIsLoading(true);
      const data = await leadService.getSavedLeads();
      setSavedLeads(data);
    } catch {
      addToast('Could not load saved leads.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (leadId) => {
    if (!window.confirm('Are you sure you want to remove this lead from your saved list?')) return;
    try {
      await leadService.deleteSavedLead(leadId);
      setSavedLeads((prev) => prev.filter((l) => l.id !== leadId));
      addToast('Lead removed successfully.', 'info');
    } catch {
      addToast('Failed to delete lead.', 'error');
    }
  };

  const handleVerifyWebsite = async (leadId) => {
    try {
      setVerifyingId(leadId);
      const res = await leadService.verifyWebsite(leadId);
      setSavedLeads((prev) =>
        prev.map((l) =>
          l.id === leadId
            ? { ...l, website_status: res.website_status, is_verified_http: res.is_verified_http }
            : l
        )
      );
      addToast(`Website status verified: "${res.website_status}"`, 'success');
    } catch {
      addToast('Website verification request failed.', 'error');
    } finally {
      setVerifyingId(null);
    }
  };

  const startEditing = (lead) => {
    setEditingLeadId(lead.id);
    setEditStatus(lead.status || 'New');
    setEditNotes(lead.notes || '');
    setEditTags(lead.tags || '');
  };

  const cancelEditing = () => {
    setEditingLeadId(null);
    setEditStatus('');
    setEditNotes('');
    setEditTags('');
  };

  const handleUpdateStatus = async (leadId) => {
    try {
      setIsUpdating(true);
      const updated = await leadService.updateLeadStatus(leadId, {
        status: editStatus,
        notes: editNotes,
        tags: editTags
      });
      setSavedLeads((prev) => prev.map((l) => (l.id === leadId ? updated : l)));
      addToast('Lead details updated successfully!', 'success');
      cancelEditing();
    } catch {
      addToast('Failed to update lead.', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleExportAllSaved = async () => {
    if (savedLeads.length === 0) return;
    try {
      await exportService.exportToCsv(savedLeads, 'saved_crm_leads');
      addToast(`Exported ${savedLeads.length} saved leads!`, 'success');
    } catch {
      addToast('Export failed.', 'error');
    }
  };

  const getWebsiteStatus = (lead) => {
    if (lead.website_status) return lead.website_status;
    if (!lead.has_website || !lead.website) return 'no_website_listed';
    if (lead.is_verified_http) return 'website_found';
    return 'website_unverified';
  };

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return savedLeads.filter((lead) => {
      const matchSearch =
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (lead.tags && lead.tags.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchStatus = statusFilter === 'all' || lead.status === statusFilter;

      const ws = getWebsiteStatus(lead);
      const matchWebsite =
        websiteFilter === 'all' ||
        (websiteFilter === 'no_website_listed' && ws === 'no_website_listed') ||
        (websiteFilter === 'website_found' && ws === 'website_found') ||
        (websiteFilter === 'website_unverified' && ws === 'website_unverified') ||
        (websiteFilter === 'website_unreachable' && ws === 'website_unreachable');

      return matchSearch && matchStatus && matchWebsite;
    });
  }, [savedLeads, searchQuery, statusFilter, websiteFilter]);

  const getStatusBadgeVariant = (st) => {
    switch (st) {
      case 'Converted':
        return 'green';
      case 'Interested':
        return 'blue';
      case 'Follow-up':
        return 'orange';
      case 'Contacted':
        return 'purple';
      case 'Not Interested':
        return 'red';
      default:
        return 'gray';
    }
  };

  const renderWebsiteBadge = (lead) => {
    const ws = getWebsiteStatus(lead);
    switch (ws) {
      case 'website_found':
        return <Badge variant="green">Website Found</Badge>;
      case 'no_website_listed':
        return <Badge variant="orange">No Website Listed</Badge>;
      case 'website_unverified':
        return <Badge variant="gray">Website Unverified</Badge>;
      case 'website_unreachable':
        return <Badge variant="red">Website Unreachable</Badge>;
      default:
        return <Badge variant="orange">No Website Listed</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-6 border border-border shadow-card">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary flex items-center gap-2.5">
            <BookmarkCheck className="w-6 h-6 text-emerald-600" />
            My Saved Leads & Pipeline
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Organize, tag, verify, and track the outreach progress of your prospective web development clients.
          </p>
        </div>

        <button
          onClick={handleExportAllSaved}
          disabled={savedLeads.length === 0}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-50 shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export All Saved ({savedLeads.length})</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="rounded-2xl border border-border bg-white p-4 shadow-card flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved leads by name, city, tag..."
            className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-medium"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-text-secondary">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-medium"
            >
              <option value="all">All Statuses ({savedLeads.length})</option>
              {statuses.map((st) => (
                <option key={st} value={st}>
                  {st} ({savedLeads.filter((l) => l.status === st).length})
                </option>
              ))}
            </select>
          </div>

          {/* Website Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-text-secondary">Website:</span>
            <select
              value={websiteFilter}
              onChange={(e) => setWebsiteFilter(e.target.value)}
              className="rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-medium"
            >
              <option value="all">All Statuses</option>
              <option value="no_website_listed">No Website Listed</option>
              <option value="website_found">Website Found</option>
              <option value="website_unverified">Website Unverified</option>
              <option value="website_unreachable">Website Unreachable</option>
            </select>
          </div>
        </div>
      </div>

      {/* Saved Leads Table */}
      <div className="rounded-2xl border border-border bg-white shadow-card overflow-hidden">
        {isLoading ? (
          <div className="py-16 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
            <p className="text-xs text-text-secondary mt-2">Loading your saved leads...</p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-text-muted">
              <BookmarkCheck className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-text-primary">
              No leads found yet. Start your first search.
            </h3>
            <p className="text-xs text-text-secondary max-w-sm mx-auto">
              {searchQuery || statusFilter !== 'all' || websiteFilter !== 'all'
                ? 'No leads match the selected filters. Try resetting the filters.'
                : 'Discover businesses without websites across any country or city and save them to your pipeline.'}
            </p>
            <button
              onClick={() => navigate('/dashboard/find-leads')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
            >
              <span>Discover Leads</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-text-secondary uppercase tracking-wider font-semibold border-b border-border">
                <tr>
                  <th className="py-3.5 px-4">Business Name</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Website Status</th>
                  <th className="py-3.5 px-4">CRM Status</th>
                  <th className="py-3.5 px-4">Tags & Notes</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {filteredLeads.map((lead) => {
                  const isEditing = editingLeadId === lead.id;
                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Name & Category */}
                      <td className="py-3.5 px-4 font-semibold text-text-primary">
                        <button
                          onClick={() => openDetailsModal(lead)}
                          className="hover:text-primary transition-colors text-left font-bold text-sm block"
                        >
                          {lead.name}
                        </button>
                        <span className="text-xs text-text-secondary font-normal">
                          {lead.category} • Score: {lead.lead_score || 50}/100
                        </span>
                      </td>

                      {/* Contact */}
                      <td className="py-3.5 px-4 text-text-primary whitespace-nowrap">
                        <div className="text-xs font-medium">{lead.phone || 'No phone listed'}</div>
                        <div className="text-[11px] text-text-secondary truncate max-w-[150px]">
                          {lead.email || 'No email on record'}
                        </div>
                      </td>

                      {/* Location */}
                      <td className="py-3.5 px-4 text-text-secondary whitespace-nowrap">
                        {lead.city}, {lead.country}
                      </td>

                      {/* Website */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {renderWebsiteBadge(lead)}
                          {lead.website && (
                            <button
                              onClick={() => handleVerifyWebsite(lead.id)}
                              disabled={verifyingId === lead.id}
                              className="text-text-muted hover:text-primary p-0.5"
                              title="Verify HTTP accessibility"
                            >
                              <RefreshCw className={`w-3 h-3 ${verifyingId === lead.id ? 'animate-spin' : ''}`} />
                            </button>
                          )}
                        </div>
                      </td>

                      {/* CRM Status (editable inline) */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {isEditing ? (
                          <select
                            value={editStatus}
                            onChange={(e) => setEditStatus(e.target.value)}
                            className="rounded-lg border border-primary bg-white py-1 px-2 text-xs font-semibold focus:outline-none"
                          >
                            {statuses.map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        ) : (
                          <Badge variant={getStatusBadgeVariant(lead.status)}>
                            {lead.status || 'New'}
                          </Badge>
                        )}
                      </td>

                      {/* Tags & Notes */}
                      <td className="py-3.5 px-4 max-w-[200px]">
                        {isEditing ? (
                          <div className="space-y-1">
                            <input
                              type="text"
                              value={editTags}
                              onChange={(e) => setEditTags(e.target.value)}
                              placeholder="Tags (e.g. Hot, VIP)"
                              className="w-full rounded border border-border px-2 py-1 text-xs"
                            />
                            <textarea
                              rows={2}
                              value={editNotes}
                              onChange={(e) => setEditNotes(e.target.value)}
                              placeholder="Personal notes..."
                              className="w-full rounded border border-border px-2 py-1 text-xs"
                            />
                          </div>
                        ) : (
                          <div>
                            {lead.tags && (
                              <div className="flex flex-wrap gap-1 mb-1">
                                {lead.tags.split(',').map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-700"
                                  >
                                    <Tag className="w-2.5 h-2.5" />
                                    {tag.trim()}
                                  </span>
                                ))}
                              </div>
                            )}
                            <p className="text-[11px] text-text-secondary truncate italic">
                              {lead.notes || 'No notes added'}
                            </p>
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(lead.id)}
                                disabled={isUpdating}
                                className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 transition-colors"
                                title="Save changes"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={cancelEditing}
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 transition-colors"
                                title="Cancel"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => startEditing(lead)}
                                className="rounded-lg p-1.5 text-text-secondary hover:bg-primary-pale hover:text-primary transition-colors"
                                title="Edit Status & Notes"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => openAnalysisModal(lead)}
                                className="rounded-lg p-1.5 text-text-secondary hover:bg-blue-50 hover:text-primary transition-colors"
                                title="Analyze Strategy"
                              >
                                <Bot className="w-4 h-4 text-primary" />
                              </button>
                              <button
                                onClick={() => openOutreachModal(lead)}
                                className="rounded-lg p-1.5 text-text-secondary hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                                title="Draft Outreach Pitch"
                              >
                                <Mail className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(lead.id)}
                                className="rounded-lg p-1.5 text-text-secondary hover:bg-rose-50 hover:text-[#DC2626] transition-colors"
                                title="Delete Saved Lead"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <BusinessDetailsModal />
      <LeadAnalysisModal />
      <OutreachModal />
    </div>
  );
};

export default MyLeads;
