import api from './api';

export const authService = {
  register: async (payload) => {
    const res = await api.post('/auth/register', payload);
    return res.data;
  },

  verifyOtp: async (payload) => {
    const res = await api.post('/auth/verify-otp', payload);
    return res.data;
  },

  resendOtp: async (payload) => {
    const res = await api.post('/auth/resend-otp', payload);
    return res.data;
  },

  login: async (payload) => {
    const res = await api.post('/auth/login', payload);
    return res.data;
  },

  forgotPassword: async (payload) => {
    const res = await api.post('/auth/forgot-password', payload);
    return res.data;
  },

  verifyResetOtp: async (payload) => {
    const res = await api.post('/auth/verify-reset-otp', payload);
    return res.data;
  },

  resetPassword: async (payload) => {
    const res = await api.post('/auth/reset-password', payload);
    return res.data;
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore network errors on logout
    }
    localStorage.removeItem('leadspark_token');
    localStorage.removeItem('leadspark_user');
  },

  getProfile: async () => {
    const res = await api.get('/users/me');
    return res.data;
  },

  updateProfile: async (payload) => {
    const res = await api.put('/users/me', payload);
    return res.data;
  },

  changePassword: async (payload) => {
    const res = await api.put('/users/change-password', payload);
    return res.data;
  },

  deleteAccount: async () => {
    const res = await api.delete('/users/me');
    return res.data;
  }
};

