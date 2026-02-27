import axiosInstance from "./axiosInstance";
import { LoginCredentials, AuthResponse } from "@/types/auth";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>(
      "/auth/login",
      credentials,
    );
    return response.data;
  },

  // You can add more auth-related calls here (e.g., refresh token, logout)
};
