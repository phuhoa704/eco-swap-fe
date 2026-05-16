import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { StoreState } from "./types";
import { createAuthSlice } from "./slices/authSlice";

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (...a) => ({
        ...createAuthSlice(...a),
      }),
      {
        name: "reuse-storage",
        partialize: (state) => ({
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      },
    ),
  ),
);
