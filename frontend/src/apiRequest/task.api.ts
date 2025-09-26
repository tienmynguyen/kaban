import { api } from "@/lib/api";
import { 
  CreateTaskBodyType, 
  UpdateTaskBodyType, 
  ChangeTaskStatusBodyType, 
  AssignTaskBodyType 
} from "@/types/request/task.type";
import { ApiResponse } from "@/types/request/response.type";

const prefix = "/projects/:projectId/tasks";

const taskApiRequest = {
  /** Tạo task mới trong project */
  createTask: async (projectId: number, data: CreateTaskBodyType) => 
    api.post<ApiResponse<any>, CreateTaskBodyType>(
      `${prefix.replace(':projectId', projectId.toString())}`, 
      data
    ),

  /** Lấy danh sách task của project */
  getTasks: async (projectId: number) => 
    api.get<ApiResponse<any>>(
      `${prefix.replace(':projectId', projectId.toString())}`
    ),

  /** Lấy chi tiết task theo id */
  getTaskById: async (projectId: number, taskId: number) => 
    api.get<ApiResponse<any>>(
      `${prefix.replace(':projectId', projectId.toString())}/${taskId}`
    ),

  /** Cập nhật thông tin task */
  updateTask: async (projectId: number, taskId: number, data: UpdateTaskBodyType) => 
    api.put<ApiResponse<any>, UpdateTaskBodyType>(
      `${prefix.replace(':projectId', projectId.toString())}/${taskId}`, 
      data
    ),

  /** Thay đổi trạng thái task */
  changeTaskStatus: async (projectId: number, taskId: number, data: ChangeTaskStatusBodyType) => 
    api.patch<ApiResponse<any>, ChangeTaskStatusBodyType>(
      `${prefix.replace(':projectId', projectId.toString())}/${taskId}/status`, 
      data
    ),

  /** Gán task cho user */
  assignTask: async (projectId: number, taskId: number, data: AssignTaskBodyType) => 
    api.patch<ApiResponse<any>, AssignTaskBodyType>(
      `${prefix.replace(':projectId', projectId.toString())}/${taskId}/assign`, 
      data
    ),

  /** Xóa task */
  deleteTask: async (projectId: number, taskId: number) => 
    api.delete<ApiResponse<any>>(
      `${prefix.replace(':projectId', projectId.toString())}/${taskId}`
    )
};

export default taskApiRequest;
