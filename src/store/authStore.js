import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Persisted customer auth session (localStorage).
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    { name: 'priyanka-auth' }
  )
);
