import { Router } from 'express'
import {
  createTaskController,
  getTaskByIdController,
  getTasksByProjectController,
  updateTaskController,
  deleteTaskController,
  changeTaskStatusController,
  assignTaskController,
  unassignTaskController,
  getAllTasksController // import controller mới
} from '@/controllers/task.controller'
import { validate } from '@/middlewares/validate.middleware'
import { CreateTaskBody, UpdateTaskBody, ChangeTaskStatusBody, AssignTaskBody } from '@/validations/task.validation'
import { RequestTargetTypeValue } from '@/constants'
import { requireProjectMemberMiddleware } from '@/middlewares/projectPermission.middleware'
import { wrapRequestHandler } from '@/utils/handlers'
import commentRoutes from './comment.route'

const taskRoutes = Router({ mergeParams: true })

taskRoutes.use(requireProjectMemberMiddleware)
taskRoutes.use('/:taskId/comments', commentRoutes)

taskRoutes.post('/', validate(CreateTaskBody, RequestTargetTypeValue.body), wrapRequestHandler(createTaskController))
taskRoutes.get('/', wrapRequestHandler(getTasksByProjectController))
taskRoutes.get('/all', wrapRequestHandler(getAllTasksController)) // <-- thêm route mới
taskRoutes.get('/:id', wrapRequestHandler(getTaskByIdController))
taskRoutes.put('/:id', validate(UpdateTaskBody, RequestTargetTypeValue.body), wrapRequestHandler(updateTaskController))
taskRoutes.delete('/:id', wrapRequestHandler(deleteTaskController))
taskRoutes.patch('/:id/status', validate(ChangeTaskStatusBody, RequestTargetTypeValue.body), wrapRequestHandler(changeTaskStatusController))
taskRoutes.patch('/:id/assign', validate(AssignTaskBody, RequestTargetTypeValue.body), wrapRequestHandler(assignTaskController))
taskRoutes.delete('/:id/unassign/:userId', wrapRequestHandler(unassignTaskController))

export default taskRoutes
