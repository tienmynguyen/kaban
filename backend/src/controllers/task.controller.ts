import { Request, Response, NextFunction } from 'express'
import { TaskService } from '@/services/task.service'
import { sendSuccess } from '@/utils/response'
import { CustomError } from '@/utils/error'
import { CodeTypeValue, TaskStatusType } from '@/constants'
import { NewTaskType, UpdateTaskType } from '@/types/task.type'
import { ProjectService } from '@/services/project.service'

const taskService = new TaskService()
const projectService = new ProjectService()

/** Tạo task mới */
export const createTaskController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projectId = Number(req.params.projectId)
    if (Number.isNaN(projectId)) {
      return next(new CustomError('Project id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
    }

    // log body để debug
    console.log('[createTaskController] body:', req.body)

    const { name, description = '', start = new Date(), end, status = 'TODO' } = req.body

    if (!name) {
      return next(new CustomError('Tên task là bắt buộc', 400, CodeTypeValue.BAD_REQUEST))
    }
    if (!end) {
      return next(new CustomError('Ngày kết thúc là bắt buộc', 400, CodeTypeValue.BAD_REQUEST))
    }

    const createTaskBody: NewTaskType = {
      projectId,
      name,
      description,
      start: new Date(start),
      end: new Date(end),
      status,
    }

    const newTask = await taskService.createTask(createTaskBody)

    return sendSuccess({
      res,
      status: 201,
      message: 'Tạo task thành công',
      data: { task: newTask },
    })
  } catch (err) {
    console.error('[createTaskController] error:', err)
    next(err)
  }
}

/** Lấy task theo id */
export const getTaskByIdController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const taskId = Number(req.params.id)
    if (Number.isNaN(taskId)) {
      return next(new CustomError('Task id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
    }

    const task = await taskService.getTaskById(taskId)
    if (!task) {
      return next(new CustomError('Không tìm thấy task!', 404, CodeTypeValue.TASK_NOT_FOUND))
    }

    return sendSuccess({
      res,
      status: 200,
      message: 'Lấy task thành công',
      data: { task },
    })
  } catch (err) {
    console.error('[getTaskByIdController] error:', err)
    next(err)
  }
}

/** Lấy danh sách task theo project */
export const getTasksByProjectController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projectId = Number(req.params.projectId)
    const tasks = await taskService.getTasksByProject(projectId)

    return sendSuccess({
      res,
      status: 200,
      message: 'Lấy danh sách task thành công',
      data: { tasks },
    })
  } catch (err) {
    console.error('[getTasksByProjectController] error:', err)
    next(err)
  }
}

/** Cập nhật task */
export const updateTaskController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const taskId = Number(req.params.id)
    if (Number.isNaN(taskId)) {
      return next(new CustomError('Task id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
    }

    const updatePayload: UpdateTaskType = req.body
    const updated = await taskService.updateTask(taskId, updatePayload)

    return sendSuccess({
      res,
      status: 200,
      message: 'Cập nhật task thành công',
      data: updated,
    })
  } catch (err) {
    console.error('[updateTaskController] error:', err)
    next(err)
  }
}

/** Xóa task */
export const deleteTaskController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const taskId = Number(req.params.id)
    if (Number.isNaN(taskId)) {
      return next(new CustomError('Task id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
    }

    await taskService.deleteTask(taskId)

    return sendSuccess({
      res,
      status: 200,
      message: 'Xóa task thành công',
    })
  } catch (err) {
    console.error('[deleteTaskController] error:', err)
    next(err)
  }
}

/** Đổi trạng thái task */
export const changeTaskStatusController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const taskId = Number(req.params.id)
    if (Number.isNaN(taskId)) {
      return next(new CustomError('Task id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
    }

    const changeStatus: TaskStatusType = req.body.status
    const updated = await taskService.changeTaskStatus(taskId, changeStatus)

    return sendSuccess({
      res,
      status: 200,
      message: 'Cập nhật trạng thái thành công',
      data: updated,
    })
  } catch (err) {
    console.error('[changeTaskStatusController] error:', err)
    next(err)
  }
}

/** Gán task cho user */
export const assignTaskController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const taskId = Number(req.params.id)
    const projectId = Number(req.params.projectId)
    const userId: number = req.body.userId

    if (Number.isNaN(taskId) || Number.isNaN(projectId)) {
      return next(new CustomError('Id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
    }

    const isMember = await projectService.isUserInProject(projectId, userId)
    if (!isMember) {
      return next(new CustomError('User không phải thành viên của project này!', 403, CodeTypeValue.USER_NOT_IN_PROJECT))
    }

    const assigned = await taskService.assignUserToTask(taskId, userId)
    if (!assigned) {
      return next(new CustomError('Người dùng đã được giao task hoặc không tồn tại!', 404, CodeTypeValue.USER_NOT_FOUND))
    }

    return sendSuccess({
      res,
      status: 200,
      message: 'Gán thành công',
      data: assigned,
    })
  } catch (err) {
    console.error('[assignTaskController] error:', err)
    next(err)
  }
}

/** Bỏ gán task */
export const unassignTaskController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const taskId = Number(req.params.id)
    const userId = Number(req.params.userId)
    if (Number.isNaN(taskId) || Number.isNaN(userId)) {
      return next(new CustomError('Id không hợp lệ!', 400, CodeTypeValue.BAD_REQUEST))
    }

    const count = await taskService.unassignUserFromTask(taskId, userId)
    if (count.count === 0) {
      return next(new CustomError('Không tìm thấy người dùng trong task này!', 404, CodeTypeValue.USER_NOT_FOUND))
    }

    return sendSuccess({
      res,
      status: 200,
      message: 'Bỏ giao nhiệm vụ thành công',
    })
  } catch (err) {
    console.error('[unassignTaskController] error:', err)
    next(err)
  }
}


/** Lấy tất cả task */
export const getAllTasksController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await taskService.getAllTasks(); // gọi method mới trong TaskService

    return sendSuccess({
      res,
      status: 200,
      message: 'Lấy toàn bộ task thành công',
      data: { tasks },
    });
  } catch (err) {
    console.error('[getAllTasksController] error:', err);
    next(err);
  }
};
