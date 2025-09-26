import { Comment } from '@prisma/client'
import { NewCommentType } from '@/types/comment.type'
import prisma from '@/database'

export class CommentService {
  // tạo mới comment
  async createComment(payload: NewCommentType): Promise<Comment> {
    return prisma.comment.create({
      data: payload,
      include: {
        user: { select: { id: true, name: true, email: true, image: true } }
      }
    })
  }

  // lấy comment theo taskId
  async getCommentsByTask(taskId: number): Promise<Comment[]> {
    return prisma.comment.findMany({
      where: { taskId },
      include: {
        user: { select: { id: true, name: true, email: true, image: true } }
      },
      orderBy: { createdAt: 'asc' }
    })
  }

  // cập nhật comment
  async updateComment(id: number, content: string): Promise<Comment> {
    return prisma.comment.update({
      where: { id },
      data: {
        content
      }
    })
  }

  // xóa comment
  async deleteComment(id: number): Promise<Comment> {
    return prisma.comment.delete({
      where: { id }
    })
  }

  // kiểm tra xem người dùng có phải là chủ sở hữu của comment không
  async isCommentOwner(commentId: number, userId: number): Promise<boolean> {
    const comment = await prisma.comment.findFirst({
      where: { id: commentId, userId }
    })
    return !!comment
  }
}
