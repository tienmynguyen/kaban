import { z } from "zod"

export const UpdateUserBody = z.object({
  email: z.string().trim().email({ message: "Email không đúng định dạng!" }).optional(),
  name: z.string().trim().min(1, "Tên người dùng là bắt buộc!").optional(),
  image: z.string().trim().url({ message: "Hình ảnh không đúng định dạng!" }).optional(),
  password: z.string().trim().min(8, { message: "Mật khẩu có 8 kí tự trở lên!" })
             .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/, { message: "Mật khẩu phải chứa ít nhất một chữ cái viết hoa, một chữ cái viết thường và một số!" }).optional()
})
.strict()

export type UpdateUserBodyType = z.infer<typeof UpdateUserBody>