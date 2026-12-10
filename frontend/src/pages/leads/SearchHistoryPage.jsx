import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { historyService } from '../../services/historyService';
import { useUIStore } from '../../store/uiStore';
import { History, RotateCw, Trash2, MapPin, Calendar, Search, Loader2 } from 'lucide-react';

export const SearchHistoryPage = () => {
  const navigate = useNavigate();
  const { addToast } = useUIStore();
  const [historyItems, setHistoryItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setIsLoading(true);
      const data = await historyService.getHistory();
      setHistoryItems(data);
    } catch {
      addToast('Failed to load search history.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEntry = async (id) => {
    try {
      await historyService.deleteEntry(id);
      setHistoryItems((prev) => prev.filter((item) => item.id !== id));
      addToast('Search record removed.', 'info');
    } catch {
      addToast('Could not delete history entry.', 'error');
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to clear your entire search history?')) return;
    try {
      await historyService.clearAll();
      setHistoryItems([]);
      addToast('Search history cleared completely.', 'success');
    } catch {
      addToast('Failed to clear search history.', 'error');
    }
  };

  const handleRepeatSearch = (item) => {
    navigate(
      `/dashboard/find-leads?keyword=${encodeURIComponent(item.keyword)}&country=${encodeURIComponent(item.country)}&city=${encodeURIComponent(item.city)}`
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-6 border border-border shadow-card">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary flex items-center gap-2.5">
            <History className="w-6 h-6 text-primary" />
            Search History
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Revisit past searches and rerun queries with a single click.
          </p>
        </div>

        {historyItems.length > 0 && (
          <button
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-[#DC2626] hover:bg-rose-100 transition-colors shadow-sm shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {/* History List */}
      <div className="rounded-2xl border border-border bg-white shadow-card overflow-hidden">
        {isLoading ? (
          <div className="py-16 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
            <p className="text-xs text-text-secondary mt-2">Loading search history...</p>
          </div>
        ) : historyItems.length === 0 ? (
          <div className="py-16 text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-text-muted">
              <History className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-text-primary">No Search History Found</h3>
            <p className="text-xs text-text-secondary max-w-sm mx-auto">
              Your business discovery queries will automatically be logged here for easy repetition.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {historyItems.map((item) => {
              const formattedDate = item.created_at
                ? new Date(item.created_at).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })
                : 'Recent';

              return (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-sm text-text-primary">
                        {item.keyword}
                      </span>
                      <span className="rounded-full bg-primary-pale text-primary text-[11px] font-semibold px-2.5 py-0.5 border border-blue-100">
                        {item.results_count} businesses found
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-text-secondary">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-text-muted" />
                        {item.city}, {item.country}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-text-muted" />
                        {formattedDate}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleRepeatSearch(item)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Rerun Search</span>
                    </button>

                    <button
                      onClick={() => handleDeleteEntry(item.id)}
                      className="rounded-xl border border-border p-2 text-text-secondary hover:bg-rose-50 hover:text-[#DC2626] transition-colors"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
