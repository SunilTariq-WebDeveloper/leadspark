import React, { useState, useEffect } from 'react';
import { useLeadStore } from '../../store/leadStore';
import { useUIStore } from '../../store/uiStore';
import { aiService } from '../../services/aiService';
import {
  X,
  Mail, 
  MessageSquare,
  MessageCircle,
  Copy,
  Check,
  Sparkles,
  Loader2,
  RefreshCw
} from 'lucide-react';
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export const OutreachModal = () => {
  const { activeLeadForAi, isOutreachModalOpen, closeOutreachModal } = useLeadStore();
  const { addToast } = useUIStore();

  const [channel, setChannel] = useState('email');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Outreach Channels
  const channels = [
    {
      id: 'email',
      name: 'Email Pitch',
      icon: Mail
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Message',
      icon: FaWhatsapp
    },
    {
      id: 'instagram',
      name: 'Instagram DM',
      icon: FaInstagram
    },
    {
      id: 'facebook',
      name: 'Facebook Message',
      icon: FaFacebook
    }
  ];

  // Generate outreach copy when modal or channel changes
  useEffect(() => {
    if (isOutreachModalOpen && activeLeadForAi) {
      generateCopy();
    }
  }, [isOutreachModalOpen, channel, activeLeadForAi]);

  const generateCopy = async () => {
    if (!activeLeadForAi) return;

    setIsLoading(true);
    setMessage('');
    setSubject('');

    try {
      const res = await aiService.generateOutreach({
        channel,
        lead_name: activeLeadForAi.name,
        category: activeLeadForAi.category,
        city: activeLeadForAi.city,
        country: activeLeadForAi.country,
        contact_person: contactPerson || undefined,
        has_website: activeLeadForAi.has_website
      });

      setSubject(res.subject || '');
      setMessage(res.message || '');
    } catch {
      addToast('Failed to generate outreach pitch with Gemini.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    const fullText = subject
      ? `Subject: ${subject}\n\n${message}`
      : message;

    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      addToast('Outreach pitch copied to clipboard!', 'info');
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      addToast('Failed to copy text.', 'error');
    }
  };

  if (!isOutreachModalOpen || !activeLeadForAi) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-modal border border-border overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border bg-[#F8FAFC]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Tailored Outreach Pitch Generator
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                <Sparkles className="w-2.5 h-2.5" /> High-Conversion Angle
              </span>
            </div>
            <h2 className="text-lg font-bold text-text-primary leading-tight">
              Pitching: {activeLeadForAi.name}
            </h2>
          </div>

          <button
            onClick={closeOutreachModal}
            className="rounded-xl p-2 text-text-secondary hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Channel Selector Tabs */}
          <div>
            <label className="block text-xs font-semibold text-text-primary mb-2">
              Select Outreach Channel
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {channels.map((ch) => {
                const Icon = ch.icon;
                const isSelected = channel === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setChannel(ch.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'border-primary bg-primary text-white shadow-sm'
                        : 'border-border bg-white text-text-secondary hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{ch.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contact Person Input & Regenerate */}
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Recipient / Business Owner Name (Optional)
              </label>
              <input
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="e.g. Sarah, David (or leave blank for general greeting)"
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <button
              type="button"
              onClick={generateCopy}
              disabled={isLoading}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-text-primary hover:bg-slate-50 transition-colors shadow-sm disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Regenerate</span>
            </button>
          </div>

          {/* Subject Line for Email */}
          {channel === 'email' && (
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Email Subject Line
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject line"
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary font-medium focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          )}

          {/* Message Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-text-primary">
                Personalized Message (Editable)
              </label>
              <span className="text-[11px] text-text-muted">
                {message.length} characters
              </span>
            </div>

            {isLoading ? (
              <div className="h-56 rounded-xl border border-border bg-slate-50 flex items-center justify-center flex-col gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
                <span className="text-xs text-text-secondary font-medium">
                  Formulating high-converting outreach pitch...
                </span>
              </div>
            ) : (
              <textarea
                rows={9}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-border bg-white p-3 text-xs text-text-primary leading-relaxed focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-sans resize-none shadow-sm"
              />
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-border bg-[#F8FAFC] flex items-center justify-between">
          <span className="text-[11px] text-text-muted">
            Customize pitch points before sending to prospective clients.
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={closeOutreachModal}
              className="rounded-xl border border-border bg-white px-4 py-2 text-xs font-semibold text-text-secondary hover:bg-slate-50 transition-colors"
            >
              Close
            </button>

            <button
              onClick={handleCopy}
              disabled={isLoading || !message}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Pitch</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutreachModal;
