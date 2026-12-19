/**
 * WHAT:  A typed React context (AuthContext), its provider and a safe `useAuth` hook.
 * WHY:   Interviewers ask "how do you type Context?" to see if you avoid the `{} as T`
 *        cheat and give consumers a clean, non-null value.
 * HOW:
 *   1. createContext<AuthValue | null>(null): the honest type.
 *   2. Provider builds the value once with useMemo / useCallback.
 *   3. useAuth() reads the context and throws if the provider is missing.
 * EDGE CASES: hook used outside the provider (throws), logging out, re-renders of the provider.
 */
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export interface User {
  id: number;
  name: string;
}

export interface AuthValue {
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
}

// STEP 1: the context may be `null` when no provider exists above the component.
// COMMON MISTAKE: createContext({} as AuthValue) compiles but hides a missing provider.
// Analogy: an intercom that is not wired in. You want a loud error, not silence.
export const AuthContext = createContext<AuthValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  // STEP 2: stable function identities. They never change, so they never cause re-renders.
  const login = useCallback((name: string) => setUser({ id: 1, name }), []);
  const logout = useCallback(() => setUser(null), []);

  // STEP 3: memoise the value. A fresh object literal on every render would re-render
  // every consumer even when nothing changed.
  const value = useMemo<AuthValue>(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// STEP 4: the hook removes `null` from the type, so consumers need no `?.` or `!`.
// INTERVIEW TIP: export the hook, not the raw context. The null check lives in ONE place.
export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (ctx === null) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
