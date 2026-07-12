/**
 * Authentication Hook
 * Mock implementation for Phase 1
 */
import { useState, useCallback } from 'react';
import { User } from '@/types';

const DEFAULT_USER: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'admin',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
  company: 'Retail Store',
};

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(DEFAULT_USER);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback((email: string, password: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setUser(DEFAULT_USER);
      setIsLoading(false);
    }, 500);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const switchRole = useCallback((role: 'admin' | 'cashier' | 'accountant') => {
    if (user) {
      setUser({ ...user, role });
    }
  }, [user]);

  return { user, isLoading, login, logout, switchRole };
};
