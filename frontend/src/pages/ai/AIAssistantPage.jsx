import React, { useState, useRef, useEffect } from 'react';
import { aiService } from '../../services/aiService';
import { useUIStore } from '../../store/uiStore';
import { 
  Bot, 
  Send, 
  Plus, 
  Trash2, 
  MessageSquare, 
  Loader2, 
  Sparkles, 
  User, 
  Database, 
  Lightbulb,
  ChevronRight
} from 'lucide-react';

export const AIAssistantPage = () => {
  const { addToast } = useUIStore();
  
  // Conversations State
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoadingConversations, setIsLoadingConversations] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    "Which businesses in my saved leads lack websites?",
    "Suggest profitable business niches in local markets",
    "What should I charge for a standard local business website?",
    "How to handle: 'We already have an active Facebook / Instagram page'?",
    "Give me a high-converting cold email pitch for local dental clinics"
  ];

  // Load conversations on mount
  useEffect(() => {
    fetchConversations();
  }, []);

  // When active conversation changes, fetch its messages
  useEffect(() => {
    if (activeConversationId) {
      fetchMessages(activeConversationId);
    } else {
      setMessages([]);
    }
  }, [activeConversationId]);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const fetchConversations = async () => {
    try {
      setIsLoadingConversations(true);
      const data = await aiService.getConversations();
      setConversations(data);
      if (data.length > 0) {
        setActiveConversationId(data[0].id);
      } else {
        // Auto-create a first conversation if none exist
        await handleCreateConversation('New Sales Consultation');
      }
    } catch {
      addToast('Could not load conversations from server.', 'error');
    } finally {
      setIsLoadingConversations(false);
    }
  };

const fetchMessages = async (convId) => {
  try {
    setIsLoadingMessages(true);

    const data = await aiService.getConversationWithMessages(convId);

    console.log("Conversation Messages API:", data);

    const messageList = Array.isArray(data)
      ? data
      : Array.isArray(data?.messages)
        ? data.messages
        : Array.isArray(data?.conversation?.messages)
          ? data.conversation.messages
          : Array.isArray(data?.data?.messages)
            ? data.data.messages
            : [];

    setMessages(messageList);
  } catch (error) {
    console.error("Fetch Messages Error:", error);
    addToast("Failed to load message thread.", "error");
    setMessages([]);
  } finally {
    setIsLoadingMessages(false);
  }
};

  const handleCreateConversation = async (customTitle) => {
    try {
      const title = customTitle || `Consultation #${conversations.length + 1}`;
      const newConv = await aiService.createConversation(title);
      setConversations((prev) => [newConv, ...prev]);
      setActiveConversationId(newConv.id);
      addToast('Started a new conversation.', 'info');
    } catch {
      addToast('Failed to create new conversation.', 'error');
    }
  };

  const handleDeleteConversation = async (e, convId) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this chat history?')) return;

    try {
      await aiService.deleteConversation(convId);
      const updated = conversations.filter((c) => c.id !== convId);
      setConversations(updated);
      if (activeConversationId === convId) {
        setActiveConversationId(updated.length > 0 ? updated[0].id : null);
      }
      addToast('Conversation deleted.', 'info');
    } catch {
      addToast('Failed to delete conversation.', 'error');
    }
  };

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isSending) return;

    // If no active conversation, create one first
    let currentConvId = activeConversationId;
    if (!currentConvId) {
      try {
        const newConv = await aiService.createConversation('Consultation');
        setConversations((prev) => [newConv, ...prev]);
        setActiveConversationId(newConv.id);
        currentConvId = newConv.id;
      } catch {
        addToast('Failed to initialize conversation.', 'error');
        return;
      }
    }

    const optimisticUserMsg = {
      id: Date.now(),
      role: 'user',
      content: text.trim(),
      created_at: new Date().toISOString()
    };

    setMessages((prev) => [...prev, optimisticUserMsg]);
    setInputMessage('');
    setIsSending(true);

    try {
      const assistantReply = await aiService.sendMessage(currentConvId, text.trim());
      setMessages((prev) => [...prev, assistantReply]);
    } catch {
      addToast('Assistant failed to respond. Check Gemini API key in backend.', 'error');
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: "I am having trouble connecting to Google Gemini right now. Please ensure `GEMINI_API_KEY` is properly configured in `backend/.env`.",
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="rounded-2xl bg-white p-6 border border-border shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-md">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-text-primary">
                Lead Prospecting & Strategy Assistant
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-blue-100 text-primary px-2 py-0.5 rounded-full">
                <Sparkles className="w-2.5 h-2.5" /> Google Gemini
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-0.5">
              Strategic guidance on outreach angles, objection handling, pricing models, and website pitches.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-text-secondary bg-[#F8FAFC] border border-border px-3.5 py-2 rounded-xl">
          <Database className="w-4 h-4 text-emerald-600" />
          <span>Grounded with your saved MySQL leads</span>
        </div>
      </div>

      {/* Main Container: 2 columns (Conversations Sidebar + Message Thread) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Conversations Sidebar (1 column) */}
        <div className="rounded-2xl border border-border bg-white shadow-card p-4 flex flex-col h-[620px]">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <span className="text-xs font-bold uppercase tracking-wider text-text-primary">
              Conversations
            </span>
            <button
              onClick={() => handleCreateConversation()}
              className="inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1 text-xs font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
              title="New Chat"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New</span>
            </button>
          </div>

          {/* List of Conversations */}
          <div className="flex-1 overflow-y-auto py-2 space-y-1.5">
            {isLoadingConversations ? (
              <div className="py-8 text-center">
                <Loader2 className="w-5 h-5 animate-spin text-primary mx-auto" />
                <span className="text-xs text-text-muted mt-2 block">Loading chats...</span>
              </div>
            ) : conversations.length === 0 ? (
              <div className="py-8 text-center text-xs text-text-muted">
                No conversations yet. Click "New" to start.
              </div>
            ) : (
              conversations.map((conv) => {
                const isActive = conv.id === activeConversationId;
                return (
                  <div
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`group flex items-center justify-between p-2.5 rounded-xl cursor-pointer text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-primary-pale text-primary border border-blue-200'
                        : 'text-text-secondary hover:bg-slate-50 hover:text-text-primary'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-primary' : 'text-text-muted'}`} />
                      <span className="truncate">{conv.title || 'Conversation'}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleDeleteConversation(e, conv.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-text-muted hover:text-rose-600 transition-opacity"
                      title="Delete conversation"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Message Thread (3 columns) */}
        <div className="md:col-span-3 rounded-2xl border border-border bg-white shadow-card overflow-hidden flex flex-col h-[620px]">
          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {isLoadingMessages ? (
              <div className="py-24 text-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
                <p className="text-xs text-text-secondary mt-2">Loading conversation thread...</p>
              </div>
            ) : messages.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-pale text-primary mx-auto border border-blue-100">
                  <Bot className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold text-text-primary">
                  Welcome to your Lead Consultation Assistant
                </h3>
                <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
                  Ask questions about pitch strategies, lead qualification, website pricing tiers, or how to approach specific local business sectors.
                </p>
              </div>
            ) : (
              messages.map((msg, index) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id || index}
                    className={`flex gap-3 text-xs leading-relaxed ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {!isUser && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-pale text-primary border border-blue-100 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
                        isUser
                          ? 'bg-primary text-white font-medium rounded-tr-none'
                          : 'bg-[#F8FAFC] text-text-primary border border-border rounded-tl-none whitespace-pre-line'
                      }`}
                    >
                      {msg.content}
                    </div>

                    {isUser && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-white mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })
            )}

            {isSending && (
              <div className="flex items-center gap-2 text-xs text-text-muted p-2.5 bg-[#F8FAFC] rounded-xl border border-border max-w-[200px]">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span>Formulating response...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Carousel */}
          <div className="p-3 bg-[#F8FAFC] border-t border-border flex items-center gap-2 overflow-x-auto">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-text-secondary whitespace-nowrap pl-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>Prompts:</span>
            </div>
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p)}
                disabled={isSending}
                className="text-xs bg-white border border-border hover:border-primary hover:text-primary transition-all px-2.5 py-1.5 rounded-lg whitespace-nowrap font-medium text-text-primary shadow-sm disabled:opacity-50"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Form Bar */}
          <div className="p-4 bg-white border-t border-border">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-3"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about outreach angles, objection handling, or website development pitches..."
                disabled={isSending}
                className="flex-1 rounded-xl border border-border bg-[#F8FAFC] py-3 px-4 text-xs text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary font-medium"
              />
              <button
                type="submit"
                disabled={isSending || !inputMessage.trim()}
                className="rounded-xl bg-primary px-5 py-3 text-white shadow-sm hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center gap-1.5 text-xs font-semibold shrink-0"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantPage;
