import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "../../app/api/auth/[...nextauth]/route";
import { SERVER_URL } from "./apis.config";

export const axiosServerInstance = axios.create({
  baseURL: SERVER_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

axiosServerInstance.interceptors.request.use(async (config) => {
  const session = await getServerSession(authOptions);
  console.log("session", session);
  if (session?.accessToken) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});
