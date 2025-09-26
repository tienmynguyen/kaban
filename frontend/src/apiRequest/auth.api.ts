import { api } from "@/lib/api"
import { GetTokenBodyType, LoginBodyType, LogoutBodyType, RegisterBodyType } from "@/types/request/auth.type";
import { ApiResponse } from "@/types/request/response.type"

const prefix = '/auth'

export type LoginResponse = {
  user: {
    id: number;
    email: string;
    name: string;
    image: string | null;
    createdAt: string; 
    updatedAt: string; 
  };
  accessToken: string;
  refreshToken: string;
}

export type RegisterResponse = {
  user: {
    id: number;
    email: string;
    name: string;
    image: string | null;
    createdAt: string; 
    updatedAt: string; 
  }
}

export type GetTokenResponse = {
  accessToken: string;
  refreshToken: string;
}

const authApiRequest = {

  /** Đăng nhập, trả về user info + accessToken + refreshToken */
  login: async(data: LoginBodyType) => 
    api.post<ApiResponse<LoginResponse>, LoginBodyType>(`${prefix}/login`, data),

  /** Đăng ký tài khoản mới, trả về user info */
  register: async(data: RegisterBodyType) => 
    api.post<ApiResponse<RegisterResponse>, RegisterBodyType>(`${prefix}/register`, data),

  /** Đăng xuất, truyền refresh token để invalidate */
  logout: async(data: LogoutBodyType) => 
    api.post<ApiResponse<void>, LogoutBodyType>(`${prefix}/logout`, data),

  /** Lấy lại accessToken mới từ refreshToken */
  getToken: async(data: GetTokenBodyType) => 
    api.post<ApiResponse<GetTokenResponse>, GetTokenBodyType>(`${prefix}/access-token`, data),
    
}

export default authApiRequest;
