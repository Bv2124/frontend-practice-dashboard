import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

// A fake auth context. You do NOT need to edit this file.
//   user     -> null or { name }
//   loading  -> true while the saved session is being restored (about 200 ms)
//   login()  -> Promise, resolves after 300 ms
//   logout() -> clears the session
const AuthContext = createContext(null);
const STORAGE_KEY = "fake-session-user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Pretend to ask the server "who am I?" when the app starts.
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = window.sessionStorage.getItem(STORAGE_KEY);
        if (saved) setUser(JSON.parse(saved));
      } catch {
        // storage can be blocked, then we simply start logged out
      }
      setLoading(false);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const login = useCallback((name) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const nextUser = { name };
        setUser(nextUser);
        try {
          window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
        } catch {
          // ignore blocked storage
        }
        resolve(nextUser);
      }, 300);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore blocked storage
    }
  }, []);

  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
