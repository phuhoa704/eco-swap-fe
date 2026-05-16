"use client";
import { QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
import { queryClient } from "./react-query.provider";
import { AuthProvider } from "./auth.provider";

export const AppProvider = ({
  children,
}: {
  readonly children: React.ReactNode;
}) => {
  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <AuthProvider>{children}</AuthProvider>
      </SessionProvider>
    </QueryClientProvider>
  );
};
