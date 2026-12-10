import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLeadStore } from '../../store/leadStore';
import { BookmarkCheck, ArrowRight, Star, Globe, Eye } from 'lucide-react';
import { Badge } from '../common/Badge';

export const RecentLeads = ({ leads = [] }) => {
  const navigate = useNavigate();
  const { openDetailsModal } = useLeadStore();

  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <BookmarkCheck className="w-4 h-4 text-emerald-600" />
            Recently Saved Leads
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Active prospects saved into your personal CRM.
          </p>
        </div>
        <button
          onClick={() => navigate('/dashboard/my-leads')}
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>View All Leads</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {leads.length === 0 ? (
        <div className="py-8 text-center text-xs text-text-muted">
          No saved leads in your pipeline yet. Search and click "Save Lead" to organize prospects.
        </div>
      ) : (
        <div className="divide-y divide-border">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50/60 px-2 rounded-xl transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-text-primary truncate">
                    {lead.name}
                  </span>
                  {lead.has_website ? (
                    <Badge variant="blue">Website</Badge>
                  ) : (
                    <Badge variant="orange">No Website</Badge>
                  )}
                </div>
                <div className="flex items-center gap-3 text-[11px] text-text-secondary mt-0.5">
                  <span>{lead.category}</span>
                  <span>•</span>
                  <span>{lead.city}, {lead.country}</span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5 text-text-primary font-medium">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {lead.rating ? lead.rating.toFixed(1) : 'N/A'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => openDetailsModal(lead)}
                className="flex items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-1.5 text-[11px] font-semibold text-text-primary hover:bg-primary-pale hover:text-primary transition-colors shadow-sm shrink-0"
              >
                <Eye className="w-3 h-3" />
                <span className="hidden sm:inline">Details</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

