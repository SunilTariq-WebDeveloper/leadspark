import React from 'react';
import { 
  Building2, 
  Globe2, 
  BookmarkCheck, 
  Search, 
  ShieldCheck, 
  Download, 
  Sparkles 
} from 'lucide-react';
import { Skeleton } from '../common/Skeleton';

export const StatsCards = ({ stats = {}, isLoading = false }) => {
  const cards = [
    {
      title: 'Total Leads Found',
      value: stats.total_leads_found ?? 0,
      icon: Building2,
      description: 'Discovered businesses',
      color: 'text-primary',
      bgColor: 'bg-primary-pale',
      borderColor: 'border-blue-100',
    },
    {
      title: 'Leads Without Websites',
      value: stats.leads_without_websites ?? 0,
      icon: Globe2,
      description: 'Prime web dev targets',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      highlight: true,
    },
    {
      title: 'Saved Leads',
      value: stats.total_saved_leads ?? stats.saved_leads ?? 0,
      icon: BookmarkCheck,
      description: 'Active CRM pipeline',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
    },
    {
      title: 'Total Searches',
      value: stats.total_searches ?? 0,
      icon: Search,
      description: 'Global location queries',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-100',
    },
    {
      title: 'Exported Leads',
      value: stats.exported_leads ?? 0,
      icon: Download,
      description: 'CSV exports downloaded',
      color: 'text-slate-700',
      bgColor: 'bg-slate-100',
      borderColor: 'border-slate-200',
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-border bg-white p-4 shadow-card flex flex-col justify-between h-32 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-8 w-8 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-7 w-16" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className={`rounded-2xl border ${card.borderColor} bg-white p-4 shadow-card transition-all hover:shadow-md flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-secondary">
                {card.title}
              </span>
              <div className={`p-2 rounded-xl ${card.bgColor} ${card.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-3">
              <div className="text-2xl font-bold text-text-primary tracking-tight">
                {Number(card.value).toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-text-secondary mt-1">
                {card.highlight ? (
                  <span className="inline-flex items-center gap-0.5 text-amber-700 font-semibold">
                    <Sparkles className="w-3 h-3" /> {card.description}
                  </span>
                ) : (
                  <span>{card.description}</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
