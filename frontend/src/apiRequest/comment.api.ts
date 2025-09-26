import { api } from "@/lib/api";
import { ApiResponse } from "@/types/request/response.type";
import { CreateCommentBody, UpdateCommentBody } from "@/types/request/comment.type";

const prefix = "/projects/:projectId/task/:taskId/comments";

const commentApiRequest = {

  /** Lấy danh sách comment của một task */
  getComments: async (projectId: number, taskId: number) =>
    api.get<ApiResponse<any>>(`${prefix.replace(':projectId', projectId.toString()).replace(':taskId', taskId.toString())}`),

  /** Tạo comment mới cho task */
  createComment: async (projectId: number, taskId: number, data: CreateCommentBody) =>
    api.post<ApiResponse<any>, CreateCommentBody>(`${prefix.replace(':projectId', projectId.toString()).replace(':taskId', taskId.toString())}`, data),

  /** Cập nhật comment theo commentId */
  updateComment: async (projectId: number, taskId: number, commentId: number, data: UpdateCommentBody) =>
    api.put<ApiResponse<any>, UpdateCommentBody>(`${prefix.replace(':projectId', projectId.toString()).replace(':taskId', taskId.toString())}/${commentId}`, data),

  /** Xóa comment theo commentId */
  deleteComment: async (projectId: number, taskId: number, commentId: number) =>
    api.delete<ApiResponse<any>>(`${prefix.replace(':projectId', projectId.toString()).replace(':taskId', taskId.toString())}/${commentId}`),
};

export default commentApiRequest;
