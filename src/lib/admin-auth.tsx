import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { hasStrings, isRecord, persistDemoSession, readDemoSession } from "./demo-session";

export type AdminRole = "eae" | "org";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  organizationId?: string;
  organizationName?: string;
}

const CREDENTIALS: Record<AdminRole, { email: string; password: string; user: AdminUser }> = {
  eae: {
    email: "admin@eae.org",
    password: "admin123",
    user: {
      id: "eae-admin-1",
      name: "Diocese Administrator",
      email: "admin@eae.org",
      role: "eae",
    },
  },
  org: {
    email: "orgadmin@eae.org",
    password: "org123",
    user: {
      id: "org-admin-1",
      name: "Karunalayam Admin",
      email: "orgadmin@eae.org",
      role: "org",
      organizationId: "org-1",
      organizationName: "AGCM Karunalayam Old Age Home",
    },
  },
};

const KEY = "ddims_admin_user";

function isAdminUser(value: unknown): value is AdminUser {
  return (
    isRecord(value) &&
    hasStrings(value, ["id", "name", "email"]) &&
    (value.role === "eae" ||
      (value.role === "org" && hasStrings(value, ["organizationId", "organizationName"])))
  );
}

interface AdminAuthContextValue {
  admin: AdminUser | null;
  hydrated: boolean;
  login: (role: AdminRole, email: string, password: string) => Promise<AdminUser>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setAdmin(readDemoSession(() => localStorage, KEY, isAdminUser));
    setHydrated(true);
  }, []);

  const persist = (u: AdminUser | null) => {
    setAdmin(u);
    persistDemoSession(() => localStorage, KEY, u);
  };

  const value: AdminAuthContextValue = {
    admin,
    hydrated,
    async login(role, email, password) {
      await new Promise((r) => setTimeout(r, 400));
      const cfg = CREDENTIALS[role];
      if (email.trim().toLowerCase() !== cfg.email || password !== cfg.password) {
        throw new Error("Invalid credentials");
      }
      persist(cfg.user);
      return cfg.user;
    },
    logout() {
      persist(null);
    },
  };

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}

export const ADMIN_DEMO_CREDENTIALS = {
  eae: { email: CREDENTIALS.eae.email, password: CREDENTIALS.eae.password },
  org: { email: CREDENTIALS.org.email, password: CREDENTIALS.org.password },
};
