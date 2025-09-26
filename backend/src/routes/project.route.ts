import { Router } from 'express'
import {
  createProjectController,
  getProjectsController,
  getProjectDetailController,
  updateProjectController,
  deleteProjectController,
  addMemberController,
  removeMemberController,
  updateMemberRoleController,
  changeProjectStatusController
} from '@/controllers/project.controller'
import { validate } from '@/middlewares/validate.middleware'
import { AddMemberBody, ChangeProjectStatusBody, CreateProjectBody, UpdateMemberRoleBody, UpdateProjectBody } from '@/validations/project.validation'
import { RequestTargetTypeValue } from '@/constants'
import { accessTokenMiddleware } from '@/middlewares/auth.middleware' 
import { wrapRequestHandler } from '@/utils/handlers'
import taskRoutes from './task.route'

const projectRoutes = Router()

projectRoutes.use(accessTokenMiddleware)

projectRoutes.post('/', validate(CreateProjectBody, RequestTargetTypeValue.body), wrapRequestHandler(createProjectController))
projectRoutes.get('/', wrapRequestHandler(getProjectsController))
projectRoutes.get('/:id', wrapRequestHandler(getProjectDetailController))
projectRoutes.put('/:id', validate(UpdateProjectBody, RequestTargetTypeValue.body), wrapRequestHandler(updateProjectController))
projectRoutes.delete('/:id', wrapRequestHandler(deleteProjectController))
projectRoutes.post('/:id/members', validate(AddMemberBody, RequestTargetTypeValue.body), wrapRequestHandler(addMemberController))
projectRoutes.delete('/:id/members/:userId', wrapRequestHandler(removeMemberController))
projectRoutes.patch('/:id/members/:memberId/role', validate(UpdateMemberRoleBody, RequestTargetTypeValue.body), wrapRequestHandler(updateMemberRoleController))
projectRoutes.patch('/:id/status',validate(ChangeProjectStatusBody, RequestTargetTypeValue.body), wrapRequestHandler(changeProjectStatusController))

projectRoutes.use('/:projectId/task', taskRoutes)

export default projectRoutes
