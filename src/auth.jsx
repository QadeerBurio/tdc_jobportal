// Who is signed in: asked once (GET /jobs-web/me); the cookie itself is httpOnly, the page never sees it.
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { jobsApi } from "./api";

const AuthContext = createContext({ user: null, ready: false });

export function AuthProvider({ children, initialUser }) {
  const [user, setUser] = useState(initialUser ?? null);
  const [ready, setReady] = useState(initialUser !== undefined);
  useEffect(() => {
    if (initialUser !== undefined) return;
    let live = true;
    jobsApi.me().then((r) => live && setUser(r.user)).catch(() => live && setUser(null)).finally(() => live && setReady(true));
    return () => { live = false; };
  }, [initialUser]);
  const login = useCallback(async (email, password) => {
    const r = await jobsApi.login(email, password);
    setUser(r.user);
    return r.user;
  }, []);
  const logout = useCallback(async () => {
    try { await jobsApi.logout(); } finally { setUser(null); }
  }, []);
  return <AuthContext.Provider value={{ user, ready, login, logout, setUser }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
