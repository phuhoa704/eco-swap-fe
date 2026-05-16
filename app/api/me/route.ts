import { axiosServerInstance } from "@/configs/axios-server.config";
import type { User, ApiResponse } from "@/types";

export async function GET() {
  const res =
    await axiosServerInstance.get<ApiResponse<User>>("/users/profile");
  const user = res.data.data;

  return Response.json({ user });
}
