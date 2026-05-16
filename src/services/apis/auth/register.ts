import type { RegisterDto } from "@/types/dto";
import { axiosServerInstance } from "@/configs/axios-server.config";
import { serverApis } from "@/configs";
import { ApiResponse, RegisterResponse } from "@/types";

export const register = async (data: RegisterDto) => {
  return await axiosServerInstance.post<ApiResponse<RegisterResponse>>(
    serverApis.register,
    data,
  );
};
