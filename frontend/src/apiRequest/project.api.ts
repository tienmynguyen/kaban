import { api } from "@/lib/api";
import { ApiResponse } from "@/types/request/response.type";
import {
  CreateProjectBodyType,
  UpdateProjectBodyType,
  AddMemberBodyType,
  UpdateMemberRoleBodyType,
  ChangeProjectStatusBodyType,
} from "@/types/request/project.type";

const prefix = '/projects';

const projectApiRequest = {

  /** Tạo project mới */
  createProject: async (data: CreateProjectBodyType) =>
    api.post<ApiResponse<any>, CreateProjectBodyType>(`${prefix}`, data),

  /** Cập nhật thông tin project */
  updateProject: async (projectId: string | number, data: UpdateProjectBodyType) =>
    api.put<ApiResponse<any>, UpdateProjectBodyType>(`${prefix}/${projectId}`, data),

  /** Lấy chi tiết project theo id */
  getProjectById: async (projectId: string | number) =>
    api.get<ApiResponse<any>>(`${prefix}/${projectId}`),

  /** Lấy danh sách tất cả project */
  getAllProject: async () =>
    api.get<ApiResponse<any>>(`${prefix}/`),

  /** Xóa project theo id */
  deleteProject: async (projectId: string | number) =>
    api.delete<ApiResponse<any>>(`${prefix}/${projectId}`),

  /** Thêm thành viên vào project */
  addMember: async (projectId: string | number, data: AddMemberBodyType) =>
    api.post<ApiResponse<any>, AddMemberBodyType>(`${prefix}/${projectId}/members`, data),

  /** Cập nhật quyền của thành viên trong project */
  updateMemberRole: async (projectId: string | number, memberId: string | number, data: UpdateMemberRoleBodyType) =>
    api.patch<ApiResponse<any>, UpdateMemberRoleBodyType>(`${prefix}/${projectId}/members/${memberId}/role`, data),

  /** Xóa thành viên khỏi project */
  removeMember: async (projectId: string | number, memberId: string | number) =>
    api.delete<ApiResponse<any>>(`${prefix}/${projectId}/members/${memberId}`),

  /** Thay đổi trạng thái project */
  changeStatus: async (projectId: string | number, data: ChangeProjectStatusBodyType) =>
    api.patch<ApiResponse<any>, ChangeProjectStatusBodyType>(`${prefix}/${projectId}/status`, data),

};

export default projectApiRequest;
