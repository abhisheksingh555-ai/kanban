import { apiClient } from "@/lib/api-client";

import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "../types/auth.types";

export const authService = {
  register(payload: RegisterRequest) {
    return apiClient<AuthResponse>(
      "/v1/auth/register",
      {
        method: "POST",
        body: payload,
      }
    );
  },

  login(payload: LoginRequest) {
    return apiClient<AuthResponse>(
      "/v1/auth/login",
      {
        method: "POST",
        body: payload,
      }
    );
  },
};