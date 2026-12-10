import { create } from 'zustand';
import { authService } from '../services/authService';

export const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('leadspark_user') || 'null'),
  token: localStorage.getItem('leadspark_token') || null,
  isAuthenticated: !!localStorage.getItem('leadspark_token'),
  isLoading: false,

  setAuth: (token, user) => {
    localStorage.setItem('leadspark_token', token);
    localStorage.setItem('leadspark_user', JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },

  updateUser: (updatedFields) => {
    const currentUser = get().user;
    if (currentUser) {
      const newUser = { ...currentUser, ...updatedFields };
      localStorage.setItem('leadspark_user', JSON.stringify(newUser));
      set({ user: newUser });
    }
  },

  logout: async () => {
    try {
      await authService.logout();
    } catch {
      // Ignore
    }
    localStorage.removeItem('leadspark_token');
    localStorage.removeItem('leadspark_user');
    set({ user: null, token: null, isAuthenticated: false });
  },

  fetchCurrentUser: async () => {
    if (!get().token) return;
    try {
      set({ isLoading: true });
      const user = await authService.getProfile();
      localStorage.setItem('leadspark_user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  }
}));

