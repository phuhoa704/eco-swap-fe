import { StateCreator } from "zustand";
import { AuthSlice, StoreState } from "../types";
import type { User } from "@/types";

export const createAuthSlice: StateCreator<StoreState, [], [], AuthSlice> = (
  set,
) => ({
  user: null,
  isAuthenticated: false,
  token: null,
  setToken: (token: string | null) => set({ token }),
  setUser: (user: User | null) => set({ user }),
  setIsAuthenticated: (isAuthenticated: boolean) => set({ isAuthenticated }),
  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
      token: null,
    }),
});
