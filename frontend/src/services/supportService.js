import api from './api';

export const supportService = {
  getTickets: async () => {
    const res = await api.get('/support/tickets');
    return res.data;
  },

  getTicketDetails: async (ticketId) => {
    const res = await api.get(`/support/tickets/${ticketId}`);
    return res.data;
  },

  createTicket: async (payload) => {
    const res = await api.post('/support/tickets', payload);
    return res.data;
  },

  replyToTicket: async (ticketId, message) => {
    const res = await api.post(`/support/tickets/${ticketId}/messages`, { message });
    return res.data;
  },

  submitContactForm: async (payload) => {
    const res = await api.post('/support/contact', payload);
    return res.data;
  }
};
