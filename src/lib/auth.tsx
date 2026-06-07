import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
}

interface AuthContextValue {
  user: User | null;
  hydrated: boolean;
  login: (phone: string, password: string) => Promise<void>;
  signup: (data: { name: string; phone: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const KEY = "ddims_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch (error) {
      console.warn("Failed to hydrate user auth state:", error);
    }
    setHydrated(true);
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(KEY, JSON.stringify(u));
    else localStorage.removeItem(KEY);
  };

  const value: AuthContextValue = {
    user,
    hydrated,
    async login(phone, password) {
      await new Promise((r) => setTimeout(r, 500));
      if (!phone || password.length < 6) throw new Error("Invalid credentials");
      persist({ id: "user-1", name: "John Doe", phone, email: "john@example.com" });
    },
    async signup(data) {
      await new Promise((r) => setTimeout(r, 600));
      persist({ id: `user-${Date.now()}`, name: data.name, phone: data.phone, email: data.email });
    },
    logout() {
      persist(null);
    },
    updateUser(patch) {
      if (!user) return;
      persist({ ...user, ...patch });
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
