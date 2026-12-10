import React from 'react';
import { useNavigate } from 'react-router-dom';
import { History, ArrowRight, RotateCw, MapPin } from 'lucide-react';

export const RecentSearches = ({ searches = [] }) => {
  const navigate = useNavigate();

  const handleRepeatSearch = (search) => {
    navigate(
      `/dashboard/find-leads?keyword=${encodeURIComponent(search.keyword)}&country=${encodeURIComponent(search.country)}&city=${encodeURIComponent(search.city)}`
    );
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <History className="w-4 h-4 text-primary" />
            Recent Searches
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Quickly rerun past business discovery queries.
          </p>
        </div>
        <button
          onClick={() => navigate('/dashboard/history')}
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {searches.length === 0 ? (
        <div className="py-8 text-center text-xs text-text-muted">
          No searches recorded yet. Discover businesses above!
        </div>
      ) : (
        <div className="divide-y divide-border">
          {searches.map((item) => (
            <div
              key={item.id}
              className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50/60 px-2 rounded-xl transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-text-primary truncate">
                    {item.keyword}
                  </span>
                  <span className="text-[10px] bg-primary-pale text-primary font-semibold px-2 py-0.5 rounded-full">
                    {item.results_count || 0} leads
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-text-secondary mt-0.5">
                  <MapPin className="w-3 h-3 text-text-muted" />
                  <span className="truncate">{item.city}, {item.country}</span>
                </div>
              </div>

              <button
                onClick={() => handleRepeatSearch(item)}
                className="flex items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-1.5 text-[11px] font-semibold text-primary hover:bg-primary-pale transition-colors shadow-sm shrink-0"
                title="Rerun search"
              >
                <RotateCw className="w-3 h-3" />
                <span className="hidden sm:inline">Rerun</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

