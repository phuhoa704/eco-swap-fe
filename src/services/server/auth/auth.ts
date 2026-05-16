import { axiosInstance, axiosServerInstance } from "@/configs";
import { apis } from "@/configs";
import type { LoginResponse } from "@/types";

export async function login(data: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  const res = await axiosInstance.post<LoginResponse>(apis.login, data);
  return res.data;
}

export async function register(data: {
  email: string;
  password: string;
  name: string;
}) {
  try {
    const res = await axiosServerInstance.post(apis.register, data);
    if (res.data) {
      return res.data;
    }
    return null;
  } catch (error) {
    console.error("Register Error:", error);
    return null;
  }
}
