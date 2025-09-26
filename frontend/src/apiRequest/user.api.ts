import { api } from "@/lib/api";
import { ApiResponse } from "@/types/request/response.type";
import { UpdateUserBodyType } from "@/types/request/user.type";

const prefix = '/users';

export type UserResponse = {
  user: {
    id: number;
    email: string;
    name: string;
    image: string | null;
    createdAt: string; 
    updatedAt: string; 
  };
};

const userApiRequest = {

  /** Lấy thông tin user hiện tại (tương ứng /users/me) */
  getMe: async () => 
    api.get<ApiResponse<UserResponse>>(`${prefix}/me`),

  /** Lấy thông tin user theo id */
  getUserById: async (userId: string | number) =>
    api.get<ApiResponse<UserResponse>>(`${prefix}/${userId}`),

  /** Cập nhật thông tin user theo id */
  updateUser: async (userId: string | number, data: UpdateUserBodyType) =>
    api.put<ApiResponse<UserResponse>, UpdateUserBodyType>(`${prefix}/${userId}`, data),
};

export default userApiRequest;
