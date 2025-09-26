import { Request, Response, NextFunction } from 'express'
import { ProjectService } from '@/services/project.service'
import { sendSuccess } from '@/utils/response'
import { CustomError } from '@/utils/error'
import { CodeTypeValue } from '@/constants'
import { NewProjectType, UpdateProjectType } from '@/types/project.type'
import { AddMemberBodyType, CreateProjectBodyType } from '@/validations/project.validation'

const projectService = new ProjectService()

export const createProjectController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const createProjectBody: CreateProjectBodyType = req.body
  const newProject: NewProjectType = {...createProjectBody, ownerId: userId }

  const project = await projectService.createProject(newProject)
  return sendSuccess({
    res,
    status: 201,
    message: 'Tạo project thành công',
    data: {
      project: project
    }
  })
}

export const getProjectsController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const projects = await projectService.getProjectsForUser(userId)
  return sendSuccess({
    res,
    status: 200,
    message: 'Lấy danh sách project thành công',
    data: {
      projects: projects
    }
  })
}

export const getProjectDetailController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const projectId = Number(req.params.id)
  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
   
  const project = await projectService.getProjectById(projectId)
  if (!project) return next(new CustomError('Không tìm thấy project!', 404, CodeTypeValue.PROJECT_NOT_FOUND))

  const isMember = await projectService.isUserInProject(projectId, userId)
  if (!isMember) return next(new CustomError('Bạn không có quyền xem project này!', 403, CodeTypeValue.USER_NOT_IN_PROJECT))
  return sendSuccess({
    res,
    status: 200,
    message: 'Lấy chi tiết project thành công',
    data: {
      project: project
    }
  })
}

export const updateMemberRoleController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const projectId = Number(req.params.id)
  const memberId = Number(req.params.memberId)
  const { role } = req.body

  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))

  const project = await projectService.getProjectById(projectId)
  if (!project) return next(new CustomError('Không tìm thấy project!', 404, CodeTypeValue.PROJECT_NOT_FOUND))

  const isOwner = await projectService.isUserProjectOwner(projectId, userId)
  if (!isOwner) return next(new CustomError('Bạn không có quyền cập nhật project!', 403, CodeTypeValue.ACCESS_DENIED))

  const updatedMember = await projectService.updateMemberRole(projectId, memberId, role)
  if( !updatedMember) return next(new CustomError('Không tìm thấy thành viên trong project!', 404, CodeTypeValue.PROJECT_MEMBER_NOT_FOUND))

  return sendSuccess({
    res,
    status: 200,
    message: 'Cập nhật quyền hạn thành viên thành công'
  })
}

export const changeProjectStatusController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const projectId = Number(req.params.id)
  const { status } = req.body

  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))

  const project = await projectService.getProjectById(projectId)
  if (!project) return next(new CustomError('Không tìm thấy project!', 404, CodeTypeValue.PROJECT_NOT_FOUND))

  const isOwner = await projectService.isUserProjectOwner(projectId, userId)
  if (!isOwner) return next(new CustomError('Bạn không có quyền cập nhật project!', 403, CodeTypeValue.ACCESS_DENIED))

  projectService.changeProjectStatus(projectId, status)
  return sendSuccess({
    res,
    status: 200,
    message: 'Cập nhật trạng thái thành công'
  })
}

export const updateProjectController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const projectId = Number(req.params.id)
  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))

  const project = await projectService.getProjectById(projectId)
  if (!project) return next(new CustomError('Không tìm thấy project!', 404, CodeTypeValue.PROJECT_NOT_FOUND))

  const isOwner = await projectService.isUserProjectOwner(projectId, userId)
  if (!isOwner) return next(new CustomError('Bạn không có quyền cập nhật project!', 403, CodeTypeValue.ACCESS_DENIED))

  const updatePayload: UpdateProjectType = req.body
  const updated = await projectService.updateProject(projectId, updatePayload)
  return sendSuccess({
    res,
    status: 200,
    message: 'Cập nhật project thành công',
    data: updated
  })
}

export const deleteProjectController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const projectId = Number(req.params.id)
  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))

  const project = await projectService.getProjectById(projectId)
  if (!project) return next(new CustomError('Không tìm thấy project!', 404, CodeTypeValue.PROJECT_NOT_FOUND))

  const isOwner = await projectService.isUserProjectOwner(projectId, userId)
  if (!isOwner) return next(new CustomError('Bạn không có quyền xóa project!', 403, CodeTypeValue.CANNOT_REMOVE_PROJECT_OWNER))

  await projectService.deleteProject(projectId)
  return sendSuccess({
    res,
    status: 200,
    message: 'Xóa project thành công'
  })
}

export const addMemberController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const projectId = Number(req.params.id)
  const addMemberBody: AddMemberBodyType = req.body

  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))

  const isOwner = await projectService.isUserProjectOwner(projectId, userId)
  if (!isOwner) return next(new CustomError('Bạn không có quyền thêm thành viên!', 403, CodeTypeValue.ACCESS_DENIED))

  const added = await projectService.addMember(projectId, addMemberBody.email, addMemberBody.role ?? 'MEMBER')
  if (!added) return next(new CustomError('Thành viên có email không đúng hoặc đã tồn tại trong project!', 409, CodeTypeValue.PROJECT_MEMBER_EXISTS))
  return sendSuccess({ 
    res, status: 201, 
    message: 'Thêm thành viên thành công', 
    data: added 
  })
}

export const removeMemberController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const projectId = Number(req.params.id)
  const deleteUserId = Number(req.params.userId)

  if (Number.isNaN(projectId)) return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
  
  const isOwner = await projectService.isUserProjectOwner(projectId, userId)
  if (!isOwner) return next(new CustomError('Bạn không có quyền xóa thành viên!', 403, CodeTypeValue.ACCESS_DENIED))
  if (userId === deleteUserId) return next(new CustomError('Không thể xóa chính chủ project!', 400, CodeTypeValue.CANNOT_REMOVE_PROJECT_OWNER))

  await projectService.removeMember(projectId, deleteUserId)
  return sendSuccess({ 
    res, 
    status: 200, 
    message: 'Xóa thành viên thành công' 
  })
}
