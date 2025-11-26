"use client";

import { createContext } from "react";

export type User = {
  name?: string;
  role?: string;
};

export const AuthContext = createContext<{
  user: User | null;
  token: string | null;
  role: string | null;
  isInitialized: boolean;
}>({
  user: null,
  token: null,
  role: null,
  isInitialized: false,
});

export const AuthActionsContext = createContext<{
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  clearToken: () => void;
}>({
  setUser: () => {},
  setToken: () => {},
  clearToken: () => {},
});
