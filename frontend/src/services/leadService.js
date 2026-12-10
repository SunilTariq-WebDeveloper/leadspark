import api from './api';

export const leadService = {
  searchLeads: async (params) => {
    const res = await api.post('/leads/search', params);
    return res.data;
  },

  getSavedLeads: async (filters = {}) => {
    const res = await api.get('/leads/saved', { params: filters });
    return res.data;
  },

  saveLead: async (leadData) => {
    const res = await api.post('/leads/save', leadData);
    return res.data;
  },

  bulkSaveLeads: async (leads) => {
    const res = await api.post('/leads/bulk-save', { leads });
    return res.data;
  },

  getLeadDetails: async (leadId) => {
    const res = await api.get(`/leads/${leadId}`);
    return res.data;
  },

  updateLead: async (leadId, updateData) => {
    const res = await api.put(`/leads/${leadId}`, updateData);
    return res.data;
  },

  deleteSavedLead: async (savedLeadId) => {
    const res = await api.delete(`/leads/${savedLeadId}`);
    return res.data;
  },

  verifyWebsite: async (leadId) => {
    const res = await api.post(`/leads/${leadId}/verify-website`);
    return res.data;
  }
};
