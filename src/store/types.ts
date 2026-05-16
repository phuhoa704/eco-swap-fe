import type { User } from "@/types";

export interface AuthSlice {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  logout: () => void;
}

export type StoreState = AuthSlice;
