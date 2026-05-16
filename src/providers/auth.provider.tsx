"use client";

import { useEffect } from "react";
import { useStore } from "@/store/useStore";
import { useGetMe } from "@/hooks/auth/useGetMe";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { setUser, setIsAuthenticated } = useStore();
  const query = useGetMe();
  useEffect(() => {
    console.log("query.data", query.data);
    if (query.data) {
      setUser(query.data);
      setIsAuthenticated(true);
    }
  }, [query.isFetching]);

  return <>{children}</>;
};
