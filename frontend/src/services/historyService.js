import api from './api';

export const historyService = {
  getHistory: async () => {
    const res = await api.get('/history');
    return res.data;
  },

  deleteEntry: async (id) => {
    const res = await api.delete(`/history/${id}`);
    return res.data;
  },

  clearAll: async () => {
    const res = await api.delete('/history');
    return res.data;
  }
};

