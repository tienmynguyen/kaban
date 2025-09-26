import { ProjectRoleValue, ProjectStatusValue } from '@/constants'
import { z } from 'zod'

// tạo mới project
export const CreateProjectBody = z.object({
  name: z.string().trim().min(1, 'Tên project không được để trống'),
  description: z.string().trim().max(255),
  type: z.string().trim().max(255).optional(),
  colorCode: z.string().trim().max(50).optional(),
  image: z.string().trim().max(255).optional(),
  start: z.string().trim()
    .min(1, 'Ngày bắt đầu không được để trống')
    .transform((v) => new Date(v)),
  end: z.string().trim()
    .min(1, 'Ngày kết thúc không được để trống')
    .transform((v) => new Date(v))
}).strict()

export type CreateProjectBodyType = z.infer<typeof CreateProjectBody>

// cập nhật project
export const UpdateProjectBody = z.object({
  name: z.string().trim().min(1).optional(),
  description: z.string().trim().max(255).optional(),
  type: z.string().trim().max(255).optional(),
  colorCode: z.string().trim().max(50).optional(),
  image: z.string().trim().max(255).optional(),
  start: z.string().trim().transform((v) => (v ? new Date(v) : undefined)).optional(),
  end: z.string().trim().transform((v) => (v ? new Date(v) : undefined)).optional(),
  status: z.enum([ProjectStatusValue.PENDING, ProjectStatusValue.IN_PROGRESS, ProjectStatusValue.ON_HOLD, ProjectStatusValue.COMPLETED, ProjectStatusValue.CANCELLED]).optional()
}).strict()

export type UpdateProjectBodyType = z.infer<typeof UpdateProjectBody>

export const AddMemberBody = z.object({
  email: z.string().trim().email({ message: "Email không đúng định dạng!" }),
  role: z.enum([ProjectRoleValue.OWNER, ProjectRoleValue.MEMBER])
})

export type AddMemberBodyType = z.infer<typeof AddMemberBody>

export const UpdateMemberRoleBody = z.object({
  role: z.enum([ProjectRoleValue.OWNER, ProjectRoleValue.MEMBER])
})

export type UpdateMemberRoleBodyType = z.infer<typeof UpdateMemberRoleBody>

export const ChangeProjectStatusBody = z.object({
  status: z.enum([ProjectStatusValue.PENDING, ProjectStatusValue.IN_PROGRESS, ProjectStatusValue.ON_HOLD, ProjectStatusValue.COMPLETED, ProjectStatusValue.CANCELLED])
})

export type ChangeProjectStatusBodyType = z.infer<typeof ChangeProjectStatusBody>