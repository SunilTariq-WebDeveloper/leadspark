import api from './api';

export const aiService = {
  getConversations: async () => {
    const res = await api.get('/ai/conversations');
    return res.data;
  },

  createConversation: async (title = 'New Lead Strategy Chat') => {
    const res = await api.post('/ai/conversations', { title });
    return res.data;
  },

  getConversationWithMessages: async (conversationId) => {
    const res = await api.get(`/ai/conversations/${conversationId}`);
    return res.data;
  },

  renameConversation: async (conversationId, title) => {
    const res = await api.put(`/ai/conversations/${conversationId}`, { title });
    return res.data;
  },

  deleteConversation: async (conversationId) => {
    const res = await api.delete(`/ai/conversations/${conversationId}`);
    return res.data;
  },

  sendMessage: async (conversationId, content) => {
    const res = await api.post(
      `/ai/conversations/${conversationId}/messages`,
      { content }
    );

    return res.data.message || {
      id: Date.now(),
      role: 'assistant',
      content: res.data.reply || 'No response received.',
      created_at: new Date().toISOString()
    };
  },

  analyzeLead: async (leadData) => {
    const res = await api.post('/ai/analyze-lead', leadData);
    return res.data;
  },

  generateOutreach: async (payload) => {
    const res = await api.post('/ai/generate-outreach', payload);
    return res.data;
  }
};
