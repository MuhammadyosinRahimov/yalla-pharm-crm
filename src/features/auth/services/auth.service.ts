import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type {
  LoginCredentials,
  LoginResponse,
  RefreshTokenResponse,
  User,
} from "../types/auth.types";

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    // Backend returns { token: string }
    return apiClient.post<LoginResponse>(endpoints.auth.login, credentials);
  },

  async logout(): Promise<void> {
    return apiClient.post(endpoints.auth.logout);
  },

  async refreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
    return apiClient.post<RefreshTokenResponse>(endpoints.auth.refresh, {
      refreshToken,
    });
  },

  async getCurrentUser(): Promise<User> {
    return apiClient.get<User>(endpoints.auth.me);
  },
};
