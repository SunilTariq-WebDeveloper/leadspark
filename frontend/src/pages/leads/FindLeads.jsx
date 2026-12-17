import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { LeadSearchForm } from "../../components/leads/LeadSearchForm";
import { LeadTable } from "../../components/leads/LeadTable";
import { BusinessDetailsModal } from "../../components/leads/BusinessDetailsModal";
import { LeadAnalysisModal } from "../../components/leads/LeadAnalysisModal";
import { OutreachModal } from "../../components/leads/OutreachModal";
import { useLeadStore } from "../../store/leadStore";
import { leadService } from "../../services/leadService";
import { Globe2, ShieldCheck, Info } from "lucide-react";

export const FindLeads = () => {
  const [searchParams] = useSearchParams();
  const keywordParam = searchParams.get("keyword");
  const countryParam = searchParams.get("country");
  const cityParam = searchParams.get("city");

  const {
    searchResults,
    currentQuery,
    apiConfigured,
    isSearching,
    setSearchResults,
    setIsSearching,
  } = useLeadStore();

  useEffect(() => {
    if (keywordParam && countryParam && cityParam) {
      if (
        currentQuery.keyword !== keywordParam ||
        currentQuery.city !== cityParam
      ) {
        autoRunSearch(keywordParam, countryParam, cityParam);
      }
    }
  }, [
    keywordParam,
    countryParam,
    cityParam,
    currentQuery.keyword,
    currentQuery.city,
  ]);

  const autoRunSearch = async (keyword, country, city) => {
    try {
      setIsSearching(true, "Searching Google Places...");
      const res = await leadService.searchLeads({
        keyword,
        country,
        city,
        max_results: 20,
      });
      setIsSearching(false, "");
      setSearchResults(res);
    } catch {
      setIsSearching(false, "");
    }
  };

  const noWebsiteCount = searchResults.filter(
    (l) =>
      !l.has_website &&
      (!l.website_status || l.website_status === "no_website_listed"),
  ).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Notice Banner: Google Maps API Status */}
      {!apiConfigured && (
        <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-primary-pale p-4 text-xs text-text-primary shadow-sm">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-semibold text-primary">
              Live API Configuration:
            </span>{" "}
            To perform live Google Places searches, add your{" "}
            <code className="font-mono bg-blue-100 px-1 py-0.5 rounded text-[11px]">
              GOOGLE_MAPS_API_KEY
            </code>{" "}
            to{" "}
            <code className="font-mono bg-blue-100 px-1 py-0.5 rounded text-[11px]">
              backend/.env
            </code>
            .
          </div>
        </div>
      )}

      {/* Search Engine Form */}
      <LeadSearchForm />

      {/* Discovery Insights Pill */}
      {searchResults.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-border shadow-card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-xl text-amber-600">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-text-primary flex items-center gap-2">
                <span>{noWebsiteCount} Leads With No Website Listed</span>
                <span className="text-xs bg-amber-100 text-amber-800 font-semibold px-2 py-0.5 rounded-full">
                  Primary Targets
                </span>
              </div>
              <p className="text-xs text-text-secondary mt-0.5">
                Found in{" "}
                <span className="font-medium text-text-primary">
                  {currentQuery.city || "target market"},{" "}
                  {currentQuery.country || "selected region"}
                </span>{" "}
                matching "{currentQuery.keyword || "selected category"}"
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Compliant with Google Places Platform Data Policies</span>
          </div>
        </div>
      )}

      {/* Results Table with Real-time Skeleton Loader */}
      <LeadTable leads={searchResults} isLoading={isSearching} />

      {/* Modals */}
      <BusinessDetailsModal />
      <LeadAnalysisModal />
      <OutreachModal />
    </div>
  );
};

export default FindLeads;
