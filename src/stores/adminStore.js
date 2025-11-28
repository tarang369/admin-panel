import { create } from 'zustand';

export const useAdminStore = create((set) => ({
  user: null,
  metrics: [],

  setUser: (user) => set({ user }),

  updateMetrics: (metrics) => set({ metrics }),
}));
