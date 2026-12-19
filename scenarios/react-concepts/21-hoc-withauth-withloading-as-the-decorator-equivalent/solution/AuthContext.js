import { createContext, useContext } from "react";

// Holds { user, login, logout }. The provider lives in App.js.
export const AuthContext = createContext({ user: null, login() {}, logout() {} });

export function useAuth() {
  return useContext(AuthContext);
}
