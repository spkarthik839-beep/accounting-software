/**
 * Mock Authentication Store
 * Using Zustand for state management
 */
import { create } from 'zustand';
import { User } from '@/types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
}

const mockUsers: Record<string, { password: string; user: User }> = {
  'demo@example.com': {
    password: 'Demo@12345',
    user: {
      id: '1',
      name: 'John Doe',
      email: 'demo@example.com',
      role: 'admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
      company: 'Demo Company',
    },
  },
};

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const userRecord = mockUsers[email];
      if (userRecord && userRecord.password === password) {
        set({ user: userRecord.user, isAuthenticated: true });
        localStorage.setItem('user', JSON.stringify(userRecord.user));
      } else {
        throw new Error('Invalid credentials');
      }
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (data: any) => {
    set({ isLoading: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const newUser: User = {
        id: Date.now().toString(),
        name: data.fullName,
        email: data.email,
        role: 'admin',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.fullName}`,
        company: data.company,
      };
      mockUsers[data.email] = {
        password: data.password,
        user: newUser,
      };
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
    localStorage.removeItem('user');
  },

  setUser: (user: User | null) => {
    set({ user, isAuthenticated: !!user });
  },
}));
