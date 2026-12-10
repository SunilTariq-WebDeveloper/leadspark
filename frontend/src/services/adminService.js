import api from './api';

export const adminService = {
  getStats: async () => {
    const res = await api.get('/admin/stats');
    return res.data;
  },

  getUsers: async (searchQuery = '') => {
    const res = await api.get('/admin/users', {
      params: searchQuery ? { search: searchQuery } : {}
    });
    return res.data;
  },

  updateUserStatus: async (userId, isActive) => {
    const res = await api.put(`/admin/users/${userId}/status`, { is_active: isActive });
    return res.data;
  },

  getTickets: async (statusFilter = 'all') => {
    const res = await api.get('/admin/tickets', {
      params: statusFilter && statusFilter !== 'all' ? { status: statusFilter } : {}
    });
    return res.data;
  },

  getTicketDetails: async (ticketId) => {
    const res = await api.get(`/admin/tickets/${ticketId}`);
    return res.data;
  },

  replyToTicket: async (ticketId, message, newStatus = 'In Progress') => {
    const res = await api.post(`/admin/tickets/${ticketId}/reply`, {
      message,
      status: newStatus
    });
    return res.data;
  },

  getActivityLogs: async (limit = 50) => {
    const res = await api.get('/admin/activity', { params: { limit } });
    return res.data;
  }
};
