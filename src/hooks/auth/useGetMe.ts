"use client";
import { getMe } from "@/services/apis/auth";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

export const useGetMe = () => {
  const { data: session }: any = useSession();

  return useQuery({
    queryKey: ["me"],
    queryFn: () => getMe(session?.accessToken),
    enabled: !!session,
  });
};
