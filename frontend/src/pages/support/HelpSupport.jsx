import React, { useState, useEffect } from 'react';
import { supportService } from '../../services/supportService';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { Badge } from '../../components/common/Badge';
import {
  HelpCircle,
  Search,
  Globe2,
  BookmarkCheck,
  Download,
  Bot,
  Settings,
  Ticket,
  Mail,
  MessageSquare,
  Plus,
  Send,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
  X,
  Loader2
} from 'lucide-react';

export const HelpSupport = () => {
  const { user } = useAuthStore();
  const { addToast } = useUIStore();

  const [activeTab, setActiveTab] = useState('help'); // 'help', 'faq', 'contact', 'tickets'

  // Tickets state
  const [tickets, setTickets] = useState([]);
  const [isLoadingTickets, setIsLoadingTickets] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketMessages, setTicketMessages] = useState([]);
  const [isViewingThread, setIsViewingThread] = useState(false);
  const [replyMessage, setReplyMessage] = useState('');
  const [isSendingReply, setIsSendingReply] = useState(false);

  // New Ticket Form State
  const [isNewTicketOpen, setIsNewTicketOpen] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [newCategory, setNewCategory] = useState('Search Assistance');
  const [newPriority, setNewPriority] = useState('Medium');
  const [newInitialMessage, setNewInitialMessage] = useState('');
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);

  // Contact Form State
  const [contactName, setContactName] = useState(user?.full_name || '');
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [contactSubject, setContactSubject] = useState('');
  const [contactCategory, setContactCategory] = useState('General Inquiry');
  const [contactMessage, setContactMessage] = useState('');
  const [isSendingContact, setIsSendingContact] = useState(false);

  // FAQ Accordion State
  const [expandedFaq, setExpandedFaq] = useState(null);

  useEffect(() => {
    if (activeTab === 'tickets') {
      fetchTickets();
    }
  }, [activeTab]);

  const fetchTickets = async () => {
    try {
      setIsLoadingTickets(true);
      const data = await supportService.getTickets();
      setTickets(data);
    } catch {
      addToast('Could not load support tickets.', 'error');
    } finally {
      setIsLoadingTickets(false);
    }
  };

  const handleOpenThread = async (ticket) => {
    setSelectedTicket(ticket);
    try {
      const details = await supportService.getTicketDetails(ticket.id);
      setTicketMessages(details.messages || []);
      setIsViewingThread(true);
    } catch {
      addToast('Failed to load ticket thread.', 'error');
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim() || isSendingReply || !selectedTicket) return;

    try {
      setIsSendingReply(true);
      await supportService.replyToTicket(selectedTicket.id, replyMessage.trim());
      addToast('Reply sent successfully!', 'success');
      setReplyMessage('');
      // Refresh thread
      const details = await supportService.getTicketDetails(selectedTicket.id);
      setTicketMessages(details.messages || []);
    } catch {
      addToast('Could not send reply.', 'error');
    } finally {
      setIsSendingReply(false);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!newSubject.trim() || !newInitialMessage.trim()) {
      addToast('Please complete all fields.', 'error');
      return;
    }

    try {
      setIsSubmittingTicket(true);
      const created = await supportService.createTicket({
        subject: newSubject.trim(),
        category: newCategory,
        priority: newPriority,
        message: newInitialMessage.trim()
      });
      addToast(`Ticket ${created.ticket_code} created successfully!`, 'success');
      setIsNewTicketOpen(false);
      setNewSubject('');
      setNewInitialMessage('');
      fetchTickets();
    } catch {
      addToast('Failed to create ticket.', 'error');
    } finally {
      setIsSubmittingTicket(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactSubject.trim() || !contactMessage.trim()) {
      addToast('Please fill out all required fields.', 'error');
      return;
    }

    try {
      setIsSendingContact(true);
      await supportService.submitContactForm({
        name: contactName,
        email: contactEmail,
        subject: contactSubject,
        category: contactCategory,
        message: contactMessage
      });
      addToast('Thank you! Our support team will reply within 24 hours.', 'success');
      setContactSubject('');
      setContactMessage('');
    } catch {
      addToast('Failed to submit message.', 'error');
    } finally {
      setIsSendingContact(false);
    }
  };

  const guideTopics = [
    {
      title: 'Getting Started',
      icon: HelpCircle,
      content: 'Welcome to LeadSpark! Our platform connects directly with the official Google Places Platform to help you discover established local businesses without official websites. Follow the guided steps below to start uncovering high-converting prospects and pitch your website development services.'
    },
    {
      title: 'How to Find Leads',
      icon: Search,
      content: 'Navigate to "Find Leads" in the sidebar. Select your target country and city, enter a business keyword (such as Restaurants, Dental Clinics, or Gyms), and apply filters like "No Website Listed Only". Click "Find Leads" to retrieve real, live business profiles.'
    },
    {
      title: 'How to Save Leads',
      icon: BookmarkCheck,
      content: 'When reviewing search results, click "Save Lead" on any business card or row to store that prospect into your private pipeline. Saved leads persist in your database and are never lost when you perform new searches.'
    },
    {
      title: 'How to Manage Leads',
      icon: Globe2,
      content: 'In "My Leads", organize your prospective clients with custom CRM statuses (New, Contacted, Interested, Follow-up, Converted, Not Interested). Add tags, record phone contact notes, and click "Verify HTTP" to run real-time domain reachability checks.'
    },
    {
      title: 'How to Export Leads',
      icon: Download,
      content: 'Export your discovered leads or saved CRM pipeline into a standard CSV file with a single click. Every export uses RFC 4180 format with UTF-8 BOM encoding for seamless compatibility with Microsoft Excel, Google Sheets, or any external CRM.'
    },
    {
      title: 'How to Use the AI Assistant',
      icon: Bot,
      content: 'Open the "Lead Assistant" to receive strategic sales guidance powered by Google Gemini. Because the assistant connects directly to your database, it provides factual answers grounded in your actual saved leads and generates tailored cold outreach pitches.'
    },
    {
      title: 'Account and Profile Help',
      icon: Settings,
      content: 'Manage your personal settings, display name, and notification preferences under "Account Settings". Your account data and pipeline remain completely isolated and private to your login credentials.'
    },
    {
      title: 'Password and Security Help',
      icon: CheckCircle2,
      content: 'Ensure your account stays secure by choosing a strong password. If you forget your password, use our step-by-step Password Recovery form to verify a secure email OTP and reset your password in one seamless flow.'
    }
  ];

  const faqs = [
    {
      q: 'Where does LeadSpark obtain business information?',
      a: 'LeadSpark connects directly to official Google Maps Platform endpoints (Google Places API & Geocoding API). We do not scrape HTML or invent contact information.'
    },
    {
      q: 'Does "No Website Listed" mean the business definitely has no site?',
      a: 'It indicates that their official Google Places profile does not list a website URL. In the vast majority of local businesses, a missing Google profile URL indicates no official digital website presence, presenting an ideal web design pitch opportunity.'
    },
    {
      q: 'Can I export my leads into Microsoft Excel or Salesforce?',
      a: 'Yes! All CSV files generated by LeadSpark are encoded with UTF-8 BOM, ensuring character accuracy when opened in Excel, Google Sheets, or CRM platforms.'
    },
    {
      q: 'Are my saved leads and search queries private?',
      a: 'Absolutely. Every user account has an isolated database scope. Other users cannot see your searches, saved leads, or AI conversations.'
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div className="rounded-2xl bg-white p-6 border border-border shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary flex items-center gap-2.5">
            <HelpCircle className="w-6 h-6 text-primary" />
            LeadSpark Help & Support Center
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Browse knowledge base articles, contact customer support, or manage your support tickets.
          </p>
        </div>

        <button
          onClick={() => {
            setActiveTab('tickets');
            setIsNewTicketOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Support Ticket</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border bg-white rounded-2xl px-6 pt-3 shadow-card gap-8 text-xs font-bold">
        <button
          onClick={() => setActiveTab('help')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'help'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Knowledge Base
        </button>
        <button
          onClick={() => setActiveTab('faq')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'faq'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          FAQ
        </button>
        <button
          onClick={() => setActiveTab('tickets')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'tickets'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Support Tickets
        </button>
        <button
          onClick={() => setActiveTab('contact')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'contact'
              ? 'border-primary text-primary'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Contact Us
        </button>
      </div>

      {/* Tab 1: Knowledge Base */}
      {activeTab === 'help' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guideTopics.map((topic, idx) => {
            const Icon = topic.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-white p-5 shadow-card space-y-2 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-primary-pale text-primary rounded-xl">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm text-text-primary">{topic.title}</h3>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed pt-1">
                  {topic.content}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: FAQ */}
      {activeTab === 'faq' && (
        <div className="rounded-2xl border border-border bg-white p-6 shadow-card space-y-3">
          <h2 className="text-sm font-bold text-text-primary mb-4">
            Frequently Asked Questions
          </h2>
          {faqs.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-border overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setExpandedFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left text-xs font-bold text-text-primary bg-slate-50/50 hover:bg-slate-100 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-text-muted" /> : <ChevronDown className="w-4 h-4 text-text-muted" />}
                </button>
                {isOpen && (
                  <div className="p-4 bg-white text-xs text-text-secondary leading-relaxed border-t border-border">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 3: Support Tickets */}
      {activeTab === 'tickets' && (
        <div className="space-y-4">
          {/* Ticket List Card */}
          <div className="rounded-2xl border border-border bg-white shadow-card overflow-hidden">
            <div className="p-4 border-b border-border bg-[#F8FAFC] flex items-center justify-between">
              <span className="text-xs font-bold text-text-primary">
                Your Support Tickets ({tickets.length})
              </span>
              <button
                onClick={() => setIsNewTicketOpen(true)}
                className="inline-flex items-center gap-1 rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Submit Ticket</span>
              </button>
            </div>

            {isLoadingTickets ? (
              <div className="py-12 text-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto" />
                <p className="text-xs text-text-secondary mt-2">Loading tickets...</p>
              </div>
            ) : tickets.length === 0 ? (
              <div className="py-12 text-center text-xs text-text-secondary space-y-1">
                <p className="font-semibold text-text-primary">No support tickets found.</p>
                <p>Have a question or encounter an issue? Create a ticket and our team will assist you.</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {tickets.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-primary">{t.ticket_code}</span>
                        <span className="font-semibold text-xs text-text-primary">{t.subject}</span>
                        <Badge variant={t.status === 'Resolved' ? 'green' : t.status === 'In Progress' ? 'blue' : 'gray'}>
                          {t.status}
                        </Badge>
                      </div>
                      <div className="text-[11px] text-text-secondary mt-1 flex items-center gap-3">
                        <span>Category: {t.category}</span>
                        <span>•</span>
                        <span>Priority: {t.priority}</span>
                        <span>•</span>
                        <span>{t.message_count || 1} messages</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleOpenThread(t)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>View Thread</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Contact Us Form */}
      {activeTab === 'contact' && (
        <div className="rounded-2xl border border-border bg-white p-6 shadow-card max-w-xl mx-auto space-y-4">
          <div>
            <h2 className="text-sm font-bold text-text-primary">Contact Support</h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Send us an inquiry and our client support team will respond within 24 hours.
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">Your Name</label>
              <input
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                required
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">Email Address</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">Category</label>
              <select
                value={contactCategory}
                onChange={(e) => setContactCategory(e.target.value)}
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Technical Issue">Technical Issue</option>
                <option value="Billing & Plans">Billing & Plans</option>
                <option value="Feature Request">Feature Request</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">Subject</label>
              <input
                type="text"
                value={contactSubject}
                onChange={(e) => setContactSubject(e.target.value)}
                required
                placeholder="Brief summary of your question"
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">Message</label>
              <textarea
                rows={4}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                required
                placeholder="Describe how we can help you..."
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              disabled={isSendingContact}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              {isSendingContact ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>Submit Inquiry</span>
            </button>
          </form>

          <div className="pt-3 border-t border-border text-center text-xs text-text-secondary">
            Direct Email: <a href="mailto:support@leadspark.com" className="font-semibold text-primary hover:underline">support@leadspark.com</a>
          </div>
        </div>
      )}

      {/* Modal: Create Ticket */}
      {isNewTicketOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-modal border border-border p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
                <Ticket className="w-4 h-4 text-primary" />
                Submit New Support Ticket
              </h3>
              <button onClick={() => setIsNewTicketOpen(false)} className="text-text-muted hover:text-text-primary">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-text-primary mb-1">Subject</label>
                <input
                  type="text"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  placeholder="e.g. Question about CSV Export formatting"
                  required
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-text-primary mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Lead Discovery">Lead Discovery</option>
                    <option value="Website Detection">Website Detection</option>
                    <option value="AI Assistant">AI Assistant</option>
                    <option value="Account & Billing">Account & Billing</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-primary mb-1">Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                    className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-text-primary mb-1">Detailed Message</label>
                <textarea
                  rows={4}
                  value={newInitialMessage}
                  onChange={(e) => setNewInitialMessage(e.target.value)}
                  placeholder="Describe your issue or question in detail..."
                  required
                  className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewTicketOpen(false)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-text-secondary hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingTicket}
                  className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
                >
                  {isSubmittingTicket ? 'Submitting...' : 'Create Ticket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal / Drawer: Ticket Message Thread */}
      {isViewingThread && selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-modal border border-border overflow-hidden max-h-[85vh] flex flex-col">
            <div className="p-4 border-b border-border bg-[#F8FAFC] flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-primary">{selectedTicket.ticket_code}</span>
                  <span className="font-bold text-sm text-text-primary">{selectedTicket.subject}</span>
                  <Badge variant={selectedTicket.status === 'Resolved' ? 'green' : 'blue'}>
                    {selectedTicket.status}
                  </Badge>
                </div>
                <span className="text-[11px] text-text-secondary mt-0.5 block">
                  Category: {selectedTicket.category} • Priority: {selectedTicket.priority}
                </span>
              </div>
              <button onClick={() => setIsViewingThread(false)} className="text-text-muted hover:text-text-primary">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {ticketMessages.map((msg) => {
                const isAdmin = msg.sender_role === 'admin';
                return (
                  <div
                    key={msg.id}
                    className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                      isAdmin
                        ? 'bg-blue-50/70 border-blue-200 ml-4'
                        : 'bg-white border-border mr-4'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className={isAdmin ? 'text-primary' : 'text-text-primary'}>
                        {isAdmin ? '🛡️ LeadSpark Support Team' : msg.sender_name || 'You'}
                      </span>
                      <span className="text-text-muted font-normal">
                        {msg.created_at ? new Date(msg.created_at).toLocaleString() : ''}
                      </span>
                    </div>
                    <p className="text-text-primary whitespace-pre-line leading-relaxed">
                      {msg.message}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Reply Input */}
            {selectedTicket.status !== 'Closed' && (
              <form onSubmit={handleSendReply} className="p-3 border-t border-border bg-white flex items-center gap-2">
                <input
                  type="text"
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type your response to the support team..."
                  className="flex-1 rounded-xl border border-border bg-[#F8FAFC] py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSendingReply || !replyMessage.trim()}
                  className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-dark transition-colors disabled:opacity-50 shrink-0 flex items-center gap-1"
                >
                  {isSendingReply ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                  <span>Reply</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
