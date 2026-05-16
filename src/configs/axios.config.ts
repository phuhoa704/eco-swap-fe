import axios from "axios";
import { SERVER_URL } from "./apis.config";

export const axiosInstance = axios.create({
  baseURL: SERVER_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

axiosInstance.interceptors.request.use((request) => {
  if (typeof window !== "undefined") {
    const authStorage = localStorage.getItem("token");
    if (authStorage) {
      request.headers.Authorization = `Bearer ${authStorage}`;
    }
  }
  return request;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const originalRequest = error.config;
    console.log("error", error);

    // if (error.response?.status === 401 && !originalRequest._retry) {
    //   originalRequest._retry = true;
    //   if (typeof window !== "undefined") {
    //     localStorage.removeItem("token");
    //     localStorage.removeItem("user");
    //     window.location.href = "/login";
    //   }
    //   return Promise.reject(error);
    // }

    // try {
    //   //refresh token here
    // } catch (refreshError) {
    //   if (typeof window !== "undefined") {
    //     localStorage.removeItem("token");
    //     localStorage.removeItem("user");
    //     window.location.href = "/login";
    //   }
    //   return Promise.reject(error);
    // }
  },
);

export default axiosInstance;
