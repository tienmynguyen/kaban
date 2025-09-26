import { Request, Response, NextFunction } from 'express'
import { ProjectService } from '@/services/project.service'
import { CustomError } from '@/utils/error'
import { CodeTypeValue } from '@/constants'

const projectService = new ProjectService()

export const requireProjectMemberMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const projectId = Number(req.params.projectId)
  const userId = req.userId as number
  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))

  const project = await projectService.getProjectById(projectId)
  if (!project) return next(new CustomError('Không tìm thấy project!', 404, CodeTypeValue.PROJECT_NOT_FOUND))

  const isMember = await projectService.isUserInProject(projectId, userId)
  if (!isMember) return next(new CustomError('Bạn không phải là thành viên của project này!', 403, CodeTypeValue.USER_NOT_IN_PROJECT))
  return next()
}

export const requireProjectOwnerMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const projectId = Number(req.params.projectId || req.params.id)
  const userId = req.userId as number
  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))

  const project = await projectService.getProjectById(projectId)
  if (!project) return next(new CustomError('Không tìm thấy project!', 404, CodeTypeValue.PROJECT_NOT_FOUND))

  const isOwner = await projectService.isUserProjectOwner(projectId, userId)
  if (!isOwner) return next(new CustomError('Bạn không phải là owner của project này!', 403, CodeTypeValue.ACCESS_DENIED))
  return next()
}
