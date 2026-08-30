// Auth Context - Global state management for authentication
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  company: null,
  factory: null,
  permissions: [],
  isAuthenticated: false,
  loading: false,
  error: null,

  setUser: (user, token, company, factory, permissions) =>
    set({
      user,
      token,
      company,
      factory,
      permissions,
      isAuthenticated: true,
      error: null,
    }),

  logout: () =>
    set({
      user: null,
      token: null,
      company: null,
      factory: null,
      permissions: [],
      isAuthenticated: false,
    }),

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}));
