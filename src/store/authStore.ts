import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User;
  isAuthenticated: true;
}

export const useAuthStore = create<AuthState>(() => ({
  user: {
    _id: 'user_default',
    name: 'Guest',
    email: 'guest@shopmind.ai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256',
    plan: 'free',
    createdAt: new Date().toISOString(),
  },
  isAuthenticated: true,
}));
