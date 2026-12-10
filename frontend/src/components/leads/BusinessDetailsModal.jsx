import React, { useState } from 'react';
import { useLeadStore } from '../../store/leadStore';
import { useUIStore } from '../../store/uiStore';
import { leadService } from '../../services/leadService';
import { exportService } from '../../services/exportService';
import { Badge } from '../common/Badge';
import {
  X,
  MapPin,
  Phone,
  Mail,
  Globe,
  Star,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Bot,
  Download,
  Compass,
  ShieldCheck,
  CheckCircle,
  RefreshCw,
  Loader2
} from 'lucide-react';

export const BusinessDetailsModal = () => {
  const { selectedLead, isDetailsModalOpen, closeDetailsModal, openOutreachModal, openAnalysisModal, updateLeadInResults } = useLeadStore();
  const { addToast } = useUIStore();
  const [isSaving, setIsSaving] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isDetailsModalOpen || !selectedLead) return null;

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await leadService.saveLead(selectedLead);
      updateLeadInResults(selectedLead.place_id, { is_saved: true });
      addToast(`"${selectedLead.name}" saved to your pipeline!`, 'success');
    } catch {
      addToast('Failed to save lead.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleVerifyWebsite = async () => {
    if (!selectedLead.id) {
      addToast('Save this lead first to track real-time HTTP verification logs.', 'info');
      return;
    }

    try {
      setIsVerifying(true);
      const res = await leadService.verifyWebsite(selectedLead.id);
      updateLeadInResults(selectedLead.place_id, {
        website_status: res.website_status,
        is_verified_http: res.is_verified_http
      });
      selectedLead.website_status = res.website_status;
      selectedLead.is_verified_http = res.is_verified_http;
      addToast(`Verification complete: Status is now "${res.website_status}"`, 'success');
    } catch {
      addToast('Failed to verify website HTTP status.', 'error');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleExport = async () => {
    try {
      await exportService.exportToCsv([selectedLead], `lead_${selectedLead.name.replace(/\s+/g, '_')}`);
      addToast('Lead exported as CSV!', 'success');
    } catch {
      addToast('Export failed.', 'error');
    }
  };

  const hasCoords = selectedLead.latitude && selectedLead.longitude;
  const mapsEmbedUrl = hasCoords
    ? `https://maps.google.com/maps?q=${selectedLead.latitude},${selectedLead.longitude}&hl=en&z=14&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(selectedLead.name + ' ' + selectedLead.city)}&hl=en&z=14&output=embed`;

  const getWebsiteStatus = () => {
    if (selectedLead.website_status) return selectedLead.website_status;
    if (!selectedLead.has_website || !selectedLead.website) return 'no_website_listed';
    if (selectedLead.is_verified_http) return 'website_found';
    return 'website_unverified';
  };

  const currentStatus = getWebsiteStatus();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-modal border border-border overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border bg-[#F8FAFC]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                {selectedLead.category || 'Business'}
              </span>
              {currentStatus === 'website_found' && <Badge variant="green">Website Found</Badge>}
              {currentStatus === 'no_website_listed' && <Badge variant="orange">No Website Listed</Badge>}
              {currentStatus === 'website_unverified' && <Badge variant="gray">Website Unverified</Badge>}
              {currentStatus === 'website_unreachable' && <Badge variant="red">Website Unreachable</Badge>}
            </div>
            <h2 className="text-xl font-bold text-text-primary leading-tight">
              {selectedLead.name}
            </h2>
            <p className="text-xs text-text-secondary flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-text-muted" />
              {selectedLead.city}, {selectedLead.country}
            </p>
          </div>

          <button
            onClick={closeDetailsModal}
            className="rounded-xl p-2 text-text-secondary hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Key Metrics Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-border p-3.5 bg-slate-50 text-center">
              <span className="text-[11px] font-semibold text-text-secondary uppercase">Lead Score</span>
              <div className="text-xl font-bold text-primary mt-1">
                {selectedLead.lead_score || 50}/100
              </div>
              <span className="text-[10px] text-text-muted">Target priority</span>
            </div>

            <div className="rounded-xl border border-border p-3.5 bg-slate-50 text-center">
              <span className="text-[11px] font-semibold text-text-secondary uppercase">Google Rating</span>
              <div className="text-xl font-bold text-amber-500 mt-1 flex items-center justify-center gap-1">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{selectedLead.rating ? selectedLead.rating.toFixed(1) : 'N/A'}</span>
              </div>
              <span className="text-[10px] text-text-muted">
                {selectedLead.total_reviews || 0} reviews
              </span>
            </div>

            <div className="rounded-xl border border-border p-3.5 bg-slate-50 text-center">
              <span className="text-[11px] font-semibold text-text-secondary uppercase">Status</span>
              <div className="text-sm font-bold text-emerald-600 mt-2 truncate">
                {selectedLead.business_status || 'OPERATIONAL'}
              </div>
              <span className="text-[10px] text-text-muted">Google entity</span>
            </div>
          </div>

          {/* Business & Contact Information */}
          <div className="rounded-xl border border-border p-4 bg-white space-y-3">
            <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider">
              Contact & Listing Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2.5 text-text-primary">
                <MapPin className="w-4 h-4 text-text-muted shrink-0" />
                <span className="font-medium text-text-secondary">Address:</span>
                <span className="truncate">{selectedLead.address || `${selectedLead.city}, ${selectedLead.country}`}</span>
              </div>

              <div className="flex items-center gap-2.5 text-text-primary">
                <Phone className="w-4 h-4 text-text-muted shrink-0" />
                <span className="font-medium text-text-secondary">Phone:</span>
                <span className="font-semibold">{selectedLead.phone || 'Not Publicly Listed'}</span>
              </div>

              <div className="flex items-center gap-2.5 text-text-primary">
                <Mail className="w-4 h-4 text-text-muted shrink-0" />
                <span className="font-medium text-text-secondary">Email:</span>
                <span>{selectedLead.email || 'No email on record'}</span>
              </div>

              <div className="flex items-center gap-2.5 text-text-primary">
                <Globe className="w-4 h-4 text-text-muted shrink-0" />
                <span className="font-medium text-text-secondary">Website:</span>
                {selectedLead.website ? (
                  <div className="flex items-center gap-2 truncate">
                    <a
                      href={selectedLead.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary hover:underline truncate"
                    >
                      {selectedLead.website}
                    </a>
                    {selectedLead.id && (
                      <button
                        onClick={handleVerifyWebsite}
                        disabled={isVerifying}
                        className="text-[10px] text-primary hover:underline flex items-center gap-0.5 shrink-0"
                        title="Run HTTP accessibility verification"
                      >
                        {isVerifying ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                        <span>Verify HTTP</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="text-amber-600 font-semibold">No website listed</span>
                )}
              </div>

              {hasCoords && (
                <div className="flex items-center gap-2.5 text-text-primary md:col-span-2">
                  <Compass className="w-4 h-4 text-text-muted shrink-0" />
                  <span className="font-medium text-text-secondary">Coordinates:</span>
                  <span className="font-mono text-[11px] text-text-muted">
                    {selectedLead.latitude}, {selectedLead.longitude} (Place ID: {selectedLead.place_id})
                  </span>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] text-text-muted">
              <span>Source: Official Google Places & Geocoding APIs</span>
              <span className="flex items-center gap-1 text-emerald-600 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> Google Places Data Compliant
              </span>
            </div>
          </div>

          {/* Google Maps Location Preview */}
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="bg-[#F8FAFC] px-4 py-2 border-b border-border flex items-center justify-between">
              <span className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Google Maps Location Preview
              </span>
              {selectedLead.google_maps_url && (
                <a
                  href={selectedLead.google_maps_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <div className="h-48 w-full bg-slate-100">
              <iframe
                title="Google Maps Location"
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0 }}
                src={mapsEmbedUrl}
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-border bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {/* Analyze Strategy */}
            <button
              onClick={() => {
                closeDetailsModal();
                openAnalysisModal(selectedLead);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-primary-pale px-3.5 py-2 text-xs font-semibold text-primary hover:bg-blue-100 transition-colors"
            >
              <Bot className="w-4 h-4" />
              <span>Analyze Strategy</span>
            </button>

            {/* Outreach Pitch */}
            <button
              onClick={() => {
                closeDetailsModal();
                openOutreachModal(selectedLead);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Generate Outreach Pitch</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-text-primary hover:bg-slate-50 transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving || selectedLead.is_saved}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedLead.is_saved
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'border border-border bg-white text-text-primary hover:bg-slate-50 shadow-sm'
              }`}
            >
              {selectedLead.is_saved ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Save Lead</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDetailsModal;
