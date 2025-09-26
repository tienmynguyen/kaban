import { z } from 'zod'

export const CreateCommentBody = z.object({
  content: z.string().min(1, 'Nội dung không được để trống')
})

export const UpdateCommentBody = z.object({
  content: z.string().min(1, 'Nội dung không được để trống')
})
