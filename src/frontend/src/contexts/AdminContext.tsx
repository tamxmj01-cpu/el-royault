import { type ReactNode, createContext, useContext, useState } from "react";

interface AdminContextValue {
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AdminContext = createContext<AdminContextValue | null>(null);

const ADMIN_TOKEN_KEY = "midnight_vault_admin_token";

export function AdminProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() =>
    localStorage.getItem(ADMIN_TOKEN_KEY),
  );

  const setToken = (t: string | null) => {
    setTokenState(t);
    if (t) {
      localStorage.setItem(ADMIN_TOKEN_KEY, t);
    } else {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  };

  const logout = () => setToken(null);

  return (
    <AdminContext.Provider
      value={{ token, setToken, logout, isAuthenticated: !!token }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
