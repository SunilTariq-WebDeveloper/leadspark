import React, { useState, useMemo } from "react";
import { Badge } from "../common/Badge";
import { TableSkeleton } from "../common/Skeleton";
import { useLeadStore } from "../../store/leadStore";
import { useUIStore } from "../../store/uiStore";
import { leadService } from "../../services/leadService";
import { exportService } from "../../services/exportService";
import {
  Star,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Eye,
  Bot,
  Mail,
  Phone,
  Download,
  ArrowUpDown,
  CheckSquare,
  Square,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Loader2,
} from "lucide-react";

export const LeadTable = ({ leads = [], isLoading = false, onLeadSaved }) => {
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("lead_score");
  const [sortOrder, setSortOrder] = useState("desc");
  const [websiteFilter, setWebsiteFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [savingPlaceId, setSavingPlaceId] = useState(null);
  const [isBulkSaving, setIsBulkSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const {
    openDetailsModal,
    openAnalysisModal,
    openOutreachModal,
    updateLeadInResults,
  } = useLeadStore();
  const { addToast } = useUIStore();

  const safeLeads = Array.isArray(leads) ? leads : [];

  // 4-state website status helper
  const getWebsiteStatus = (lead) => {
    if (lead?.website_status) return lead.website_status;
    if (!lead?.has_website && !lead?.website) return "no_website_listed";
    if (lead?.is_verified_http) return "website_found";
    return "website_unverified";
  };

  // Filter & Search
  const filteredLeads = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return safeLeads.filter((lead) => {
      if (!lead) return false;

      const name = String(lead.name || "").toLowerCase();
      const category = String(lead.category || "").toLowerCase();
      const city = String(lead.city || "").toLowerCase();

      const matchSearch =
        !q || name.includes(q) || category.includes(q) || city.includes(q);

      const status = getWebsiteStatus(lead);
      const matchWebsite =
        websiteFilter === "all" ||
        (websiteFilter === "no_website_listed" &&
          status === "no_website_listed") ||
        (websiteFilter === "website_found" && status === "website_found") ||
        (websiteFilter === "website_unverified" &&
          status === "website_unverified") ||
        (websiteFilter === "website_unreachable" &&
          status === "website_unreachable");

      return matchSearch && matchWebsite;
    });
  }, [safeLeads, searchTerm, websiteFilter]);

  // Sort
  const sortedLeads = useMemo(() => {
    return [...filteredLeads].sort((a, b) => {
      if (sortBy === "name") {
        const strA = String(a?.name || "");
        const strB = String(b?.name || "");
        return sortOrder === "asc"
          ? strA.localeCompare(strB)
          : strB.localeCompare(strA);
      }

      const valA = Number(a?.[sortBy] ?? 0);
      const valB = Number(b?.[sortBy] ?? 0);
      return sortOrder === "asc" ? valA - valB : valB - valA;
    });
  }, [filteredLeads, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(sortedLeads.length / pageSize) || 1;
  const paginatedLeads = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedLeads.slice(start, start + pageSize);
  }, [sortedLeads, currentPage]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const handleSelectAll = () => {
    if (
      selectedIds.size === paginatedLeads.length &&
      paginatedLeads.length > 0
    ) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedLeads.map((l) => l.place_id)));
    }
  };

  const toggleSelectOne = (placeId) => {
    const next = new Set(selectedIds);
    if (next.has(placeId)) {
      next.delete(placeId);
    } else {
      next.add(placeId);
    }
    setSelectedIds(next);
  };

  const handleSaveOne = async (lead) => {
    try {
      setSavingPlaceId(lead.place_id);
      await leadService.saveLead(lead);
      updateLeadInResults(lead.place_id, { is_saved: true });
      addToast(`"${lead.name}" added to Saved Leads!`, "success");
      if (onLeadSaved) onLeadSaved();
    } catch {
      addToast("Failed to save lead.", "error");
    } finally {
      setSavingPlaceId(null);
    }
  };

  const handleBulkSave = async () => {
    const leadsToSave = safeLeads.filter((l) => selectedIds.has(l.place_id));
    if (leadsToSave.length === 0) return;

    try {
      setIsBulkSaving(true);
      await leadService.bulkSaveLeads(leadsToSave);
      leadsToSave.forEach((l) =>
        updateLeadInResults(l.place_id, { is_saved: true }),
      );
      addToast(
        `Successfully saved ${leadsToSave.length} leads to your pipeline!`,
        "success",
      );
      setSelectedIds(new Set());
      if (onLeadSaved) onLeadSaved();
    } catch {
      addToast("Failed to bulk save leads.", "error");
    } finally {
      setIsBulkSaving(false);
    }
  };

  const handleExportSelected = async () => {
    const leadsToExport = safeLeads.filter((l) => selectedIds.has(l.place_id));
    if (leadsToExport.length === 0) return;

    try {
      setIsExporting(true);
      await exportService.exportToCsv(leadsToExport, "selected_leads");
      addToast(`Downloaded ${leadsToExport.length} leads as CSV!`, "success");
    } catch {
      addToast("CSV export failed.", "error");
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportAll = async () => {
    if (safeLeads.length === 0) return;

    try {
      setIsExporting(true);
      await exportService.exportToCsv(safeLeads, "all_discovered_leads");
      addToast(`Downloaded all ${safeLeads.length} leads as CSV!`, "success");
    } catch {
      addToast("CSV export failed.", "error");
    } finally {
      setIsExporting(false);
    }
  };

  const copyToClipboard = (text, id) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addToast("Copied to clipboard!", "info");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const renderStatusBadge = (lead) => {
    const status = getWebsiteStatus(lead);
    switch (status) {
      case "website_found":
        return <Badge variant="green">Website Found</Badge>;
      case "no_website_listed":
        return <Badge variant="orange">No Website Listed</Badge>;
      case "website_unverified":
        return <Badge variant="gray">Website Unverified</Badge>;
      case "website_unreachable":
        return <Badge variant="red">Website Unreachable</Badge>;
      default:
        return <Badge variant="orange">No Website Listed</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-border bg-white shadow-card p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-primary">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Discovering business leads from Google Places Platform...</span>
        </div>
        <TableSkeleton rows={6} cols={7} />
      </div>
    );
  }

  if (safeLeads.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-white p-12 text-center shadow-card">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-pale text-primary mb-3">
          <Search className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-text-primary">
          No leads found yet. Start your first search.
        </h3>
        <p className="text-xs text-text-secondary mt-1 max-w-sm mx-auto">
          Choose a business keyword, select country and city above to discover
          potential website development clients.
        </p>
      </div>
    );
  }

  const startItem =
    sortedLeads.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, sortedLeads.length);

  return (
    <div className="rounded-2xl border border-border bg-white shadow-card overflow-hidden">
      {/* Table Toolbar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 md:p-5 border-b border-border bg-[#F8FAFC]">
        {/* Left: Search within results & Status filter */}
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative min-w-[200px] flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search in results..."
              className="w-full rounded-xl border border-border bg-white py-2 pl-9 pr-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-medium"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-text-muted" />
            <select
              value={websiteFilter}
              onChange={(e) => {
                setWebsiteFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-border bg-white py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-medium"
            >
              <option value="all">All Website Statuses</option>
              <option value="no_website_listed">
                No Website Listed (Primary Targets)
              </option>
              <option value="website_found">Website Found</option>
              <option value="website_unverified">Website Unverified</option>
              <option value="website_unreachable">Website Unreachable</option>
            </select>
          </div>
        </div>

        {/* Right: Bulk Actions */}
        <div className="flex items-center gap-2">
          {selectedIds.size > 0 && (
            <>
              <button
                onClick={handleBulkSave}
                disabled={isBulkSaving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>Save Selected ({selectedIds.size})</span>
              </button>

              <button
                onClick={handleExportSelected}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-semibold text-text-primary hover:bg-slate-50 transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                <span>Export Selected</span>
              </button>
            </>
          )}

          <button
            onClick={handleExportAll}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-primary-pale px-3.5 py-2 text-xs font-semibold text-primary hover:bg-blue-100 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export All ({safeLeads.length})</span>
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] text-text-secondary uppercase tracking-wider font-semibold border-b border-border">
            <tr>
              <th className="py-3.5 px-4 w-10">
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="text-text-muted hover:text-primary p-0.5"
                  aria-label="Select all"
                >
                  {selectedIds.size === paginatedLeads.length &&
                  paginatedLeads.length > 0 ? (
                    <CheckSquare className="w-4 h-4 text-primary" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                </button>
              </th>
              <th
                className="py-3.5 px-4 cursor-pointer select-none"
                onClick={() => toggleSort("name")}
              >
                <div className="flex items-center gap-1.5">
                  <span>Business Name</span>
                  <ArrowUpDown className="w-3 h-3 text-text-muted" />
                </div>
              </th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Email</th>
              <th className="py-3.5 px-4">Phone</th>
              <th className="py-3.5 px-4">Location</th>
              <th
                className="py-3.5 px-4 cursor-pointer select-none"
                onClick={() => toggleSort("rating")}
              >
                <div className="flex items-center gap-1.5">
                  <span>Rating</span>
                  <ArrowUpDown className="w-3 h-3 text-text-muted" />
                </div>
              </th>
              <th className="py-3.5 px-4">Website Status</th>
              <th
                className="py-3.5 px-4 cursor-pointer select-none"
                onClick={() => toggleSort("lead_score")}
              >
                <div className="flex items-center gap-1.5">
                  <span>Lead Score</span>
                  <ArrowUpDown className="w-3 h-3 text-text-muted" />
                </div>
              </th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-white">
            {paginatedLeads.map((lead, index) => {
              const rowKey = lead.place_id || `${lead.name || "lead"}-${index}`;
              const isSelected = selectedIds.has(lead.place_id);
              const reviewCount = lead.review_count ?? lead.total_reviews ?? 0;

              return (
                <tr
                  key={rowKey}
                  className={`hover:bg-blue-50/40 transition-colors ${
                    isSelected ? "bg-primary-pale/40" : ""
                  }`}
                >
                  {/* Checkbox */}
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => toggleSelectOne(lead.place_id)}
                      className="p-0.5"
                    >
                      {isSelected ? (
                        <CheckSquare className="w-4 h-4 text-primary" />
                      ) : (
                        <Square className="w-4 h-4 text-text-muted" />
                      )}
                    </button>
                  </td>

                  {/* Business Name */}
                  <td className="py-3 px-4 font-semibold text-text-primary max-w-[200px] truncate">
                    <button
                      onClick={() => openDetailsModal(lead)}
                      className="hover:text-primary transition-colors text-left font-semibold truncate block w-full"
                    >
                      {lead.name || "Unknown Business"}
                    </button>
                  </td>

                  {/* Category */}
                  <td className="py-3 px-4 text-text-secondary whitespace-nowrap">
                    {lead.category || "Business"}
                  </td>

                  {/* Email */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    {lead.email ? (
                      <div className="flex items-center gap-1.5">
                        <Badge variant="green">Verified</Badge>
                        <button
                          onClick={() =>
                            copyToClipboard(lead.email, `email-${rowKey}`)
                          }
                          className="text-text-muted hover:text-primary p-0.5"
                          title="Copy email"
                        >
                          {copiedId === `email-${rowKey}` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    ) : (
                      <Badge variant="gray">Email Not Found</Badge>
                    )}
                  </td>

                  {/* Phone */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    {lead.phone ? (
                      <div className="flex items-center gap-1.5 text-text-primary font-medium">
                        <Phone className="w-3 h-3 text-text-muted" />
                        <span>{lead.phone}</span>
                        <button
                          onClick={() =>
                            copyToClipboard(lead.phone, `phone-${rowKey}`)
                          }
                          className="text-text-muted hover:text-primary p-0.5"
                          title="Copy phone"
                        >
                          {copiedId === `phone-${rowKey}` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    ) : (
                      <Badge variant="gray">Phone Not Found</Badge>
                    )}
                  </td>

                  {/* Location */}
                  <td className="py-3 px-4 text-text-secondary whitespace-nowrap">
                    {[lead.city, lead.country].filter(Boolean).join(", ") ||
                      "—"}
                  </td>

                  {/* Rating */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 font-semibold text-text-primary">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>
                        {lead.rating ? Number(lead.rating).toFixed(1) : "N/A"}
                      </span>
                      <span className="text-[10px] text-text-muted font-normal">
                        ({reviewCount})
                      </span>
                    </div>
                  </td>

                  {/* 4-State Website Status Badge */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    {renderStatusBadge(lead)}
                  </td>

                  {/* Lead Score */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 font-bold text-xs px-2 py-0.5 rounded-md ${
                        (lead.lead_score ?? 0) >= 80
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : (lead.lead_score ?? 0) >= 60
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {lead.lead_score ?? 50}/100
                    </span>
                  </td>

                  {/* Actions Column */}
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      {/* View Details */}
                      <button
                        onClick={() => openDetailsModal(lead)}
                        className="rounded-lg p-1.5 text-text-secondary hover:bg-primary-pale hover:text-primary transition-colors"
                        title="View Full Business Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* Strategic Analysis */}
                      <button
                        onClick={() => openAnalysisModal(lead)}
                        className="rounded-lg p-1.5 text-text-secondary hover:bg-blue-50 hover:text-primary transition-colors"
                        title="Analyze Prospect Strategy"
                      >
                        <Bot className="w-4 h-4 text-primary" />
                      </button>

                      {/* Outreach Generator */}
                      <button
                        onClick={() => openOutreachModal(lead)}
                        className="rounded-lg p-1.5 text-text-secondary hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                        title="Generate Outreach Pitch"
                      >
                        <Mail className="w-4 h-4" />
                      </button>

                      {/* Google Maps link */}
                      {lead.google_maps_url && (
                        <a
                          href={lead.google_maps_url}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg p-1.5 text-text-secondary hover:bg-slate-100 hover:text-text-primary transition-colors"
                          title="Open in Google Maps"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}

                      {/* Save Lead */}
                      <button
                        onClick={() => handleSaveOne(lead)}
                        disabled={
                          savingPlaceId === lead.place_id || lead.is_saved
                        }
                        className={`rounded-lg p-1.5 transition-colors ${
                          lead.is_saved
                            ? "text-primary bg-primary-pale cursor-default"
                            : "text-text-secondary hover:bg-primary-pale hover:text-primary"
                        }`}
                        title={
                          lead.is_saved ? "Saved in pipeline" : "Save Lead"
                        }
                      >
                        {lead.is_saved ? (
                          <BookmarkCheck className="w-4 h-4 text-primary" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 border-t border-border bg-[#F8FAFC] text-xs text-text-secondary">
        <div>
          Showing{" "}
          <span className="font-semibold text-text-primary">{startItem}</span>{" "}
          to <span className="font-semibold text-text-primary">{endItem}</span>{" "}
          of{" "}
          <span className="font-semibold text-text-primary">
            {sortedLeads.length}
          </span>{" "}
          leads
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="flex items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-1.5 font-medium hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <span className="px-2 font-semibold text-text-primary">
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-1.5 font-medium hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadTable;
