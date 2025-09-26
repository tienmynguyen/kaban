import { Task, UserTask } from '@prisma/client'
import { NewTaskType, UpdateTaskType } from '@/types/task.type'
import prisma from '@/database'
import { TaskStatusType } from '@/constants'

export class TaskService {

  //  Tạo mới task
  async createTask(data: NewTaskType): Promise<Task> {
    return prisma.task.create({ data })
  }

  // Lấy task theo ID
  async getTaskById(id: number): Promise<Task | null> {
    return prisma.task.findUnique({
      where: { id },
      include: {
        project: true,
        comments: {
          orderBy: { createdAt: 'asc' }
        },
        userTasks: {
          include: {
            user: { select: { id: true, email: true, name: true, image: true } }
          }
        }
      }
    })
  }

  // Lấy danh sách task theo project ID
  async getTasksByProject(projectId: number): Promise<Task[]> {
    return prisma.task.findMany({
      where: { projectId },
      include: {
        userTasks: {
          include: { user: { select: { id: true, name: true, email: true, image: true } } }
        }
      },
      orderBy: { updatedAt: 'desc' }
    })
  }

  // Cập nhật task
  async updateTask(id: number, data: UpdateTaskType): Promise<Task> {
    return prisma.task.update({
      where: { id },
      data
    })
  }

  // Xoá task
  async deleteTask(id: number): Promise<Task> {
    return prisma.task.delete({ where: { id } })
  }

  // Thay đổi trạng thái task
  async changeTaskStatus(id: number, status: TaskStatusType): Promise<Task> {
    return prisma.task.update({
      where: { id },
      data: {
        status
      }
    })
  }

  // Gán người dùng vào task
  async assignUserToTask(taskId: number, userId: number): Promise<UserTask | null> {
    const exists = await prisma.userTask.findFirst({ where: { taskId, userId } })
    if (exists) return null
    return prisma.userTask.create({ data: { taskId, userId } })
  }

  // Bỏ gán người dùng khỏi task
  async unassignUserFromTask(taskId: number, userId: number): Promise<{count: number}> {
    return prisma.userTask.deleteMany({ where: { taskId, userId } })
  }

  // Lấy danh sách người dùng được gán vào task
  async getAssignees(taskId: number): Promise<UserTask[]> {
    return prisma.userTask.findMany({
      where: { taskId },
      include: { user: { select: { id: true, name: true, email: true, image: true } } }
    })
  }

  // Lấy project ID của task
  async getTaskProjectId(taskId: number): Promise<number | null> {
    const t = await prisma.task.findUnique({ where: { id: taskId }, select: { projectId: true } })
    return t ? t.projectId : null
  }
  async getAllTasks(): Promise<Task[]> {
  return prisma.task.findMany({
    include: {
      project: true,
      userTasks: {
        include: { user: { select: { id: true, name: true, email: true, image: true } } }
      },
      comments: {
        orderBy: { createdAt: 'asc' }
      }
    },
    orderBy: { updatedAt: 'desc' }
  })
}
}
