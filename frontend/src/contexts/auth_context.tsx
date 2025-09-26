"use client";

import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { api } from "@/lib/api";
import { LoginBodyType, RegisterBodyType } from "@/types/request/auth.type";
import authApiRequest, { LoginResponse, RegisterResponse } from "@/apiRequest/auth.api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export interface User {
  id: number;
  email: string;
  name: string;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  login: (data: LoginBodyType) => Promise<void>;
  register: (data: RegisterBodyType) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Load token & user từ localStorage khi reload
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedAccessToken = localStorage.getItem("accessToken");
      const storedRefreshToken = localStorage.getItem("refreshToken");
      const storedUser = localStorage.getItem("user");

      if (storedAccessToken) {
        setAccessToken(storedAccessToken);
        api.setToken(storedAccessToken); // luôn set vào api
      }
      if (storedRefreshToken) setRefreshToken(storedRefreshToken);
      if (storedUser) setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (data: LoginBodyType) => {
    try {
      setIsLoading(true);
      const response = await authApiRequest.login(data);

      if (!response.success || response.error) {
        toast.error(response.error?.message || "Login failed");
        return;
      }

      const { user, accessToken, refreshToken } = response.data as LoginResponse;

      // Lưu vào localStorage
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(user));

      // Set vào state & api
      api.setToken(accessToken);
      setAccessToken(accessToken);
      setRefreshToken(refreshToken);
      setUser(user);

      router.replace("/");
      toast.success(response.message);
    } catch (error: any) {
      toast.error(`Lỗi: ${error.message || error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterBodyType) => {
    try {
      setIsLoading(true);
      const response = await authApiRequest.register(data);

      if (!response.success || response.error) {
        toast.error(response.error?.message || "Register failed");
        return;
      }

      const { user } = response.data as RegisterResponse;
      router.replace("/login");
      toast.success(`Người dùng: ${user.name} - ${response.message}`);
    } catch (error: any) {
      toast.error(`Lỗi: ${error.message || error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken") as string;
      const response = await authApiRequest.logout({ refreshToken });

      if (!response.success || response.error) {
        toast.error(response.error?.message || "Logout failed");
      } else {
        // Xóa hết dữ liệu
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        api.setToken(null);
        setAccessToken(null);
        setRefreshToken(null);
        setUser(null);

        router.replace("/login");
        toast.success(response.message);
      }
    } catch (error: any) {
      toast.error(`Lỗi: ${error.message || error}`);
    }
  };

  const contextValue = useMemo(
    () => ({
      accessToken,
      refreshToken,
      user,
      isLoading,
      login,
      register,
      logout
    }),
    [accessToken, refreshToken, user, isLoading]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
