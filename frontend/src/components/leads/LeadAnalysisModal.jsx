import React, { useState, useEffect } from 'react';
import { useLeadStore } from '../../store/leadStore';
import { useUIStore } from '../../store/uiStore';
import { aiService } from '../../services/aiService';
import {
  X,
  Bot,
  Sparkles,
  CheckCircle,
  TrendingUp,
  Target,
  LayoutTemplate,
  Loader2,
  Copy,
  Check,
  Send
} from 'lucide-react';

export const LeadAnalysisModal = () => {
  const { activeLeadForAi, isAnalysisModalOpen, closeAnalysisModal, openOutreachModal } = useLeadStore();
  const { addToast } = useUIStore();

  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isAnalysisModalOpen && activeLeadForAi) {
      loadAnalysis();
    } else {
      setAnalysis(null);
    }
  }, [isAnalysisModalOpen, activeLeadForAi]);

  const loadAnalysis = async () => {
    setIsLoading(true);
    try {
      const data = await aiService.analyzeLead({
        name: activeLeadForAi.name,
        category: activeLeadForAi.category,
        city: activeLeadForAi.city,
        country: activeLeadForAi.country,
        address: activeLeadForAi.address,
        has_website: activeLeadForAi.has_website,
        website: activeLeadForAi.website,
        rating: activeLeadForAi.rating || 0.0,
        total_reviews: activeLeadForAi.total_reviews || 0,
        phone: activeLeadForAi.phone
      });
      setAnalysis(data);
    } catch {
      addToast('Failed to analyze business lead with AI.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const copyAnalysis = () => {
    if (!analysis) return;
    const text = `
LEAD ANALYSIS: ${activeLeadForAi?.name}
Lead Score: ${analysis.lead_score}/100
Suggested Website Type: ${analysis.suggested_website_type}

SUMMARY:
${analysis.business_summary}

TARGET AUDIENCE:
${analysis.target_audience}

POTENTIAL WEBSITE REQUIREMENTS:
${analysis.potential_requirements?.map((r) => `• ${r}`).join('\n')}

GROWTH OPPORTUNITIES:
${analysis.growth_opportunities?.map((g) => `• ${g}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    addToast('Lead proposal blueprint copied to clipboard!', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isAnalysisModalOpen || !activeLeadForAi) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-modal border border-border overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  AI Lead Analysis & Strategy
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-blue-100 text-primary px-2 py-0.5 rounded-full">
                  <Sparkles className="w-2.5 h-2.5" /> High-Conviction Prospect
                </span>
              </div>
              <h2 className="text-lg font-bold text-text-primary leading-tight mt-0.5">
                {activeLeadForAi.name}
              </h2>
            </div>
          </div>

          <button
            onClick={closeAnalysisModal}
            className="rounded-xl p-2 text-text-secondary hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {isLoading ? (
            <div className="py-16 text-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
              <p className="text-sm font-semibold text-text-primary">
                Analyzing business digital footprint...
              </p>
              <p className="text-xs text-text-secondary max-w-xs mx-auto">
                Evaluating online reviews, local competitors, and formulating customized website specifications.
              </p>
            </div>
          ) : analysis ? (
            <>
              {/* Score and Website Type Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-blue-100 bg-primary-pale p-4 text-center sm:col-span-1">
                  <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                    Lead Score
                  </span>
                  <div className="text-3xl font-extrabold text-primary mt-1">
                    {analysis.lead_score}/100
                  </div>
                  <span className="text-[11px] text-text-secondary">High Pitch Viability</span>
                </div>

                <div className="rounded-xl border border-border bg-white p-4 sm:col-span-2 flex flex-col justify-center">
                  <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-1">
                    <LayoutTemplate className="w-3.5 h-3.5 text-primary" />
                    Suggested Website Type
                  </span>
                  <div className="text-sm font-bold text-text-primary mt-1">
                    {analysis.suggested_website_type}
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Recommended architecture to maximize local search conversions.
                  </p>
                </div>
              </div>

              {/* Business Summary */}
              <div className="rounded-xl border border-border p-4 bg-[#F8FAFC]">
                <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-2">
                  Business Summary
                </h4>
                <p className="text-xs text-text-secondary leading-relaxed font-normal">
                  {analysis.business_summary}
                </p>
              </div>

              {/* Potential Website Requirements */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Potential Website Requirements (Pitch Points)
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {analysis.potential_requirements?.map((req, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-lg border border-border bg-white p-2.5 text-xs text-text-primary"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 font-semibold text-[11px]">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Target Audience & Growth Opportunities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-border p-4 bg-white space-y-2">
                  <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-primary" />
                    Target Audience
                  </h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {analysis.target_audience}
                  </p>
                </div>

                <div className="rounded-xl border border-border p-4 bg-white space-y-2">
                  <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    Growth Opportunities
                  </h4>
                  <ul className="space-y-1.5 text-xs text-text-secondary">
                    {analysis.growth_opportunities?.map((opp, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-primary font-bold">•</span>
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          ) : null}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-[#F8FAFC] flex items-center justify-between">
          <button
            onClick={copyAnalysis}
            disabled={!analysis || isLoading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-semibold text-text-primary hover:bg-slate-50 transition-colors shadow-sm disabled:opacity-50"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copied Proposal!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Proposal Summary</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              closeAnalysisModal();
              openOutreachModal(activeLeadForAi);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Draft Outreach Message</span>
          </button>
        </div>
      </div>
    </div>
  );
};

