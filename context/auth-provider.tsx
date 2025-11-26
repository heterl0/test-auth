"use client";

import {
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AuthActionsContext, AuthContext, User } from "./auth-context";
import { persistTokenCookie } from "@/utils/persist-token-cookie";
import { extractRoleFromToken } from "@/utils/extract-role-from-token";
import { readTokenFromCookie } from "@/utils/read-token-from-cookie";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const setToken = useCallback(
    (nextToken: string | null) => {
      setTokenState(nextToken);
      persistTokenCookie(nextToken);
      setRole(extractRoleFromToken(nextToken));
    },
    [setTokenState]
  );

  const clearToken = useCallback(() => {
    setTokenState(null);
    persistTokenCookie(null);
    setRole(null);
  }, [setTokenState]);

  useEffect(() => {
    const existingToken = readTokenFromCookie();

    startTransition(() => {
      if (existingToken) {
        setTokenState(existingToken);
        setRole(extractRoleFromToken(existingToken));
      }

      setIsInitialized(true);
    });
  }, []);

  const authValues = useMemo(
    () => ({
      user,
      token,
      role,
      isInitialized,
    }),
    [user, token, role, isInitialized]
  );

  const authActions = useMemo(
    () => ({
      setUser,
      setToken,
      clearToken,
    }),
    [setUser, setToken, clearToken]
  );

  return (
    <AuthContext.Provider value={authValues}>
      <AuthActionsContext.Provider value={authActions}>
        {children}
      </AuthActionsContext.Provider>
    </AuthContext.Provider>
  );
};
