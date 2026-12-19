import { createContext, useContext, useState } from "react";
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

// TODO 1: the type should be AuthValue | null and the default value null.
// `any` hides the problem that a component may run outside the provider.
export const AuthContext = createContext<any>(undefined);

// TODO 2: type the props: { children: ReactNode }.
export function AuthProvider({ children }: any) {
  const [user, setUser] = useState<User | null>(null);

  // TODO 3: build the value with useMemo and useCallback so it stays stable between renders.
  const value = {
    user,
    login: (name: string) => setUser({ id: 1, name }),
    logout: () => setUser(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// TODO 4: return type AuthValue. Throw new Error("useAuth must be used inside <AuthProvider>")
// when the context is null, so callers never get null.
export function useAuth(): any {
  return useContext(AuthContext);
}
