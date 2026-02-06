"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";
import { authService } from "../services/auth.service";
import { queryKeys } from "@/lib/query/query-keys";
import type { LoginCredentials, User } from "../types/auth.types";
import { toast } from "@/hooks/use-toast";

export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const {
    user,
    isAuthenticated,
    loginWithUser,
    logout: clearAuth,
    setUser,
  } = useAuthStore();

  const { data: currentUser, isLoading: isLoadingUser } = useQuery({
    queryKey: queryKeys.auth.user(),
    queryFn: authService.getCurrentUser,
    enabled: isAuthenticated && !user,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Update user in store when fetched
  if (currentUser && (!user || user.id !== currentUser.id)) {
    setUser(currentUser);
  }

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (data) => {
      // Backend returns token and user info
      const userData: User = {
        id: data.userId,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phoneNumber: "",
        role: data.role as User["role"],
      };

      loginWithUser(userData, data.token);
      queryClient.setQueryData(queryKeys.auth.user(), userData);

      const displayName = data.firstName || data.email;
      toast({
        title: "Успешный вход",
        description: `Добро пожаловать, ${displayName}!`,
        variant: "default",
      });
      router.push("/");
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка входа",
        description: error.message || "Неверные учетные данные",
        variant: "destructive",
      });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      clearAuth();
      queryClient.clear();
      router.push("/login");
    },
    onError: () => {
      clearAuth();
      queryClient.clear();
      router.push("/login");
    },
  });

  return {
    user: currentUser || user,
    isAuthenticated,
    isLoading: isLoadingUser,
    login: loginMutation.mutate,
    logout: logoutMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
  };
}
