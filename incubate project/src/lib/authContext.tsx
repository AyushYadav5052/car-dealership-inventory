'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';


interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string, role: 'user' | 'admin') => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Backend integration point: replace with POST /api/auth/login and JWT decode
const MOCK_AUTH_USERS = [
  { id: 'usr-001', name: 'Marcus Webb', email: 'marcus.webb@autolot.com', password: 'Admin@AutoLot2026', role: 'admin' as const },
  { id: 'usr-002', name: 'Priya Nair', email: 'priya.nair@autolot.com', password: 'Sales@AutoLot2026', role: 'user' as const },
  { id: 'usr-003', name: 'Devon Carter', email: 'devon.carter@autolot.com', password: 'Sales@AutoLot2026', role: 'user' as const },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [registeredUsers, setRegisteredUsers] = useState(MOCK_AUTH_USERS);

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('autolot_user') : null;
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('autolot_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    // Backend integration point: POST /api/auth/login → returns JWT
    await new Promise(r => setTimeout(r, 600));
    const found = registeredUsers.find(u => u.email === email && u.password === password);
    if (!found) {
      return { success: false, error: 'Invalid credentials — use the demo accounts below to sign in' };
    }
    const authUser: AuthUser = { id: found.id, name: found.name, email: found.email, role: found.role };
    setUser(authUser);
    localStorage.setItem('autolot_user', JSON.stringify(authUser));
    return { success: true };
  }, [registeredUsers]);

  const register = useCallback(async (name: string, email: string, password: string, role: 'user' | 'admin') => {
    // Backend integration point: POST /api/auth/register → returns JWT
    await new Promise(r => setTimeout(r, 600));
    const exists = registeredUsers.find(u => u.email === email);
    if (exists) return { success: false, error: 'An account with this email already exists.' };
    const newUser = { id: `usr-${Date.now()}`, name, email, password, role };
    setRegisteredUsers(prev => [...prev, newUser]);
    const authUser: AuthUser = { id: newUser.id, name, email, role };
    setUser(authUser);
    localStorage.setItem('autolot_user', JSON.stringify(authUser));
    return { success: true };
  }, [registeredUsers]);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('autolot_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}