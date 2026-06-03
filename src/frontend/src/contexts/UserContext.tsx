import { useActor } from "@caffeineai/core-infrastructure";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { createActor } from "../backend";

const TOKEN_KEY = "midnight_vault_user_token";
const ADMIN_KEY = "elr_is_admin";

interface UserState {
  token: string | null;
  name: string;
  email: string;
  isLoggedIn: boolean;
  isAdmin: boolean;
}

interface UserContextValue extends UserState {
  isAuthLoading: boolean;
  login: (token: string, name: string, email: string, admin?: boolean) => void;
  logout: () => void;
  updateProfile: (name: string, email: string) => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserState>({
    token: null,
    name: "",
    email: "",
    isLoggedIn: false,
    isAdmin: false,
  });
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const { actor, isFetching } = useActor(createActor);

  // Restore session from localStorage on mount.
  // isAuthLoading starts as true and only becomes false once:
  //   1. No saved token exists, OR
  //   2. The actor is ready and the getUserProfile call resolves/rejects, OR
  //   3. The actor definitively failed to initialize (isFetching=false, actor=null).
  useEffect(() => {
    const saved = localStorage.getItem(TOKEN_KEY);

    // No token — nothing to restore, unblock immediately.
    if (!saved) {
      setIsAuthLoading(false);
      return;
    }

    // Actor still initializing — keep waiting.
    if (isFetching) return;

    // Actor failed to initialize (isFetching=false but actor still null) — unblock so
    // the page doesn't spin forever. The user will need to log in manually.
    if (!actor) {
      setIsAuthLoading(false);
      return;
    }

    let cancelled = false;
    Promise.all([actor.getUserProfile(saved), actor.checkAdminToken(saved)])
      .then(([profileResult, adminFlag]) => {
        if (cancelled) return;
        if (profileResult.__kind__ === "ok") {
          const storedAdmin = localStorage.getItem(ADMIN_KEY) === "true";
          const resolvedAdmin = adminFlag || storedAdmin;
          if (resolvedAdmin) {
            localStorage.setItem(ADMIN_KEY, "true");
          } else {
            localStorage.removeItem(ADMIN_KEY);
          }
          setState({
            token: saved,
            name: profileResult.ok.name,
            email: profileResult.ok.email,
            isLoggedIn: true,
            isAdmin: resolvedAdmin,
          });
        } else {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(ADMIN_KEY);
        }
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(ADMIN_KEY);
        }
      })
      .finally(() => {
        if (!cancelled) setIsAuthLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actor, isFetching]);

  const login = useCallback(
    (token: string, name: string, email: string, admin = false) => {
      localStorage.setItem(TOKEN_KEY, token);
      if (admin) {
        localStorage.setItem(ADMIN_KEY, "true");
      } else {
        localStorage.removeItem(ADMIN_KEY);
      }
      setState({ token, name, email, isLoggedIn: true, isAdmin: admin });
    },
    [],
  );

  const logout = useCallback(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (actor && token) {
      actor.logoutUser(token).catch(() => {});
    }
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_KEY);
    setState({
      token: null,
      name: "",
      email: "",
      isLoggedIn: false,
      isAdmin: false,
    });
  }, [actor]);

  const updateProfile = useCallback((name: string, email: string) => {
    setState((prev) => ({ ...prev, name, email }));
  }, []);

  return (
    <UserContext.Provider
      value={{ ...state, isAuthLoading, login, logout, updateProfile }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
