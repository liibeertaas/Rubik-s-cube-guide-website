import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { UserDTO } from '@cubic/shared';
import { getMe, login as apiLogin, logout as apiLogout, register as apiRegister } from './api';

interface AuthContextValue {
  user: UserDTO | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMe()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const value: AuthContextValue = {
    user,
    loading,
    async login(email, password) {
      setUser(await apiLogin(email, password));
    },
    async register(email, password) {
      setUser(await apiRegister(email, password));
    },
    async logout() {
      // Clear local state even if the request fails (e.g. the token already
      // expired and the server answers 401) — otherwise the UI stays "logged
      // in" with no way out.
      await apiLogout().catch(() => {});
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
