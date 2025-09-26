import { Request, Response, NextFunction } from 'express'
import { CommentService } from '@/services/comment.service'
import { CustomError } from '@/utils/error'
import { CodeTypeValue } from '@/constants'
import { sendSuccess } from '@/utils/response'

const commentService = new CommentService()

export const createCommentController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const taskId = Number(req.params.taskId)
  const { content } = req.body
  if (Number.isNaN(taskId)) return next(new CustomError('Task id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))

  const comment = await commentService.createComment({ content, taskId, userId })
  return sendSuccess({
    res,
    status: 201,
    message: 'Tạo comment thành công',
    data: comment
  })
}

export const getCommentsByTaskController = async (req: Request, res: Response, next: NextFunction) => {
  const taskId = Number(req.params.taskId)
  if (Number.isNaN(taskId)) return next(new CustomError('Task id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
  const comments = await commentService.getCommentsByTask(taskId)
  return sendSuccess({
    res,
    status: 200,
    message: 'Lấy danh sách comment thành công',
    data: comments
  })
}

export const updateCommentController = async (req: Request, res: Response, next: NextFunction) => {
  const commentId = Number(req.params.commentId)
  const userId = req.userId as number
  const content: string = req.body.content
  const isOwner = await commentService.isCommentOwner(commentId, userId)
  if (!isOwner) return next(new CustomError('Bạn không có quyền sửa bình luận này!', 403, CodeTypeValue.FORBIDDEN))
    
  const comment = await commentService.updateComment(commentId, content)
  return sendSuccess({
    res,
    status: 200,
    message: 'Cập nhật comment thành công',
    data: comment
  })
}

export const deleteCommentController = async (req: Request, res: Response, next: NextFunction) => {
  const commentId = Number(req.params.commentId)
  const userId = req.userId as number
  const isOwner = await commentService.isCommentOwner(commentId, userId)
  if (!isOwner) return next(new CustomError('Bạn không có quyền xóa bình luận này!', 403, CodeTypeValue.FORBIDDEN))
  await commentService.deleteComment(commentId)
  return sendSuccess({
    res,
    status: 200,
    message: 'Xóa comment thành công'
  })
}
