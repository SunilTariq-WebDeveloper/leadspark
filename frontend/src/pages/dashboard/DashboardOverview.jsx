import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardService } from '../../services/dashboardService';
import { StatsCards } from '../../components/dashboard/StatsCards';
import { AnalyticsChart } from '../../components/dashboard/AnalyticsChart';
import { RecentSearches } from '../../components/dashboard/RecentSearches';
import { RecentLeads } from '../../components/dashboard/RecentLeads';
import { BusinessDetailsModal } from '../../components/leads/BusinessDetailsModal';
import { LeadAnalysisModal } from '../../components/leads/LeadAnalysisModal';
import { OutreachModal } from '../../components/leads/OutreachModal';
import { 
  Search, 
  MapPin, 
  Globe, 
  ArrowRight, 
  Sparkles, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { COUNTRIES_DATA } from '../../utils/countriesData';

export const DashboardOverview = () => {
  const navigate = useNavigate();
  const [analyticsData, setAnalyticsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Quick search widget state
  const [quickKeyword, setQuickKeyword] = useState('Restaurants');
  const [quickCountry, setQuickCountry] = useState('Pakistan');
  const [quickCity, setQuickCity] = useState('Lahore');
  const [quickCities, setQuickCities] = useState([]);

  useEffect(() => {
    fetchDashboardAnalytics();
  }, []);

  useEffect(() => {
    const matched = COUNTRIES_DATA.find((c) => c.country.toLowerCase() === quickCountry.toLowerCase());
    if (matched && matched.cities.length > 0) {
      setQuickCities(matched.cities);
      setQuickCity(matched.cities[0]);
    }
  }, [quickCountry]);

  const fetchDashboardAnalytics = async () => {
    try {
      setIsLoading(true);
      const data = await dashboardService.getAnalytics();
      setAnalyticsData(data);
    } catch (err) {
      console.error("Dashboard analytics error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    navigate(
      `/dashboard/find-leads?keyword=${encodeURIComponent(quickKeyword)}&country=${encodeURIComponent(quickCountry)}&city=${encodeURIComponent(quickCity)}`
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner / Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-white p-6 border border-border shadow-card">
        <div>
          <span className="text-xs font-semibold text-primary uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> High-Conviction Prospecting
          </span>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
            Discover Businesses Without Websites
          </h1>
          <p className="text-xs text-text-secondary mt-1 max-w-xl">
            Target local businesses with high customer ratings that lack an official website. Reach out and convert them into website development clients.
          </p>
        </div>

        <button
          onClick={() => navigate('/dashboard/find-leads')}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors shrink-0"
        >
          <Search className="w-4 h-4" />
          <span>Launch Search Engine</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 5 Real Statistics Cards with Skeleton Loading */}
      <StatsCards stats={analyticsData?.stats || {}} isLoading={isLoading} />

      {/* Quick Search Bar Widget */}
      <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <Search className="w-4 h-4 text-primary" />
            Quick Lead Discovery
          </h3>
          <span className="text-[11px] text-text-secondary">Instant Google Places query</span>
        </div>

        <form onSubmit={handleQuickSearch} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <input
              type="text"
              value={quickKeyword}
              onChange={(e) => setQuickKeyword(e.target.value)}
              placeholder="Business keyword..."
              className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
              required
            />
          </div>

          <div>
            <select
              value={quickCountry}
              onChange={(e) => setQuickCountry(e.target.value)}
              className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
            >
              {COUNTRIES_DATA.map((c) => (
                <option key={c.code} value={c.country}>{c.country}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={quickCity}
              onChange={(e) => setQuickCity(e.target.value)}
              className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
            >
              {quickCities.map((ct) => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2 px-4 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Leads</span>
          </button>
        </form>
      </div>

      {/* Analytics Chart & Activity Breakdown */}
      <AnalyticsChart data={analyticsData?.monthly_activity || []} />

      {/* 2-Column: Recent Searches & Recently Discovered Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentSearches searches={analyticsData?.recent_searches || []} />
        <RecentLeads leads={analyticsData?.recent_leads || []} />
      </div>

      {/* Active Modals */}
      <BusinessDetailsModal />
      <LeadAnalysisModal />
      <OutreachModal />
    </div>
  );
};

