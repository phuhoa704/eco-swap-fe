import { apis } from "@/configs";
import { axiosInstance } from "@/configs";
import type { User } from "@/types";

export const getMe = async (token: string | null): Promise<User> => {
  const res = await axiosInstance.get<User>(apis.me, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
