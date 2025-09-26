import { TaskStatusValue } from '@/constants'
import { z } from 'zod'

export const CreateTaskBody = z.object({
  name: z.string().trim().min(1, 'Tên task không được để trống'),
  description: z.string().trim().max(255, 'Mô tả tối đa 255 ký tự'),
  start: z.string().trim().min(1, 'Ngày bắt đầu không được để trống').transform((v) => new Date(v)),
  end: z.string().trim().min(1, 'Ngày kết thúc không được để trống').transform((v) => new Date(v)),
}).strict()

export type CreateTaskBodyType = z.infer<typeof CreateTaskBody>

export const UpdateTaskBody = z.object({
  name: z.string().trim().min(1).optional(),
  description: z.string().trim().max(255).optional(),
  start: z.string().trim().transform((v) => (v ? new Date(v) : undefined)).optional(),
  end: z.string().trim().transform((v) => (v ? new Date(v) : undefined)).optional(),
  status: z.enum([TaskStatusValue.TODO, TaskStatusValue.IN_PROGRESS, TaskStatusValue.COMPLETED]).optional()
}).strict()

export type UpdateTaskBodyType = z.infer<typeof UpdateTaskBody>

export const ChangeTaskStatusBody = z.object({
  status: z.enum([TaskStatusValue.TODO, TaskStatusValue.IN_PROGRESS, TaskStatusValue.COMPLETED])
}).strict()

export type ChangeTaskStatusBodyType = z.infer<typeof ChangeTaskStatusBody>

export const AssignTaskBody = z.object({
  userId: z.number()
}).strict()

export type AssignTaskBodyType = z.infer<typeof AssignTaskBody>
