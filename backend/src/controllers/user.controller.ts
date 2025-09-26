import { NextFunction, Request, Response } from "express";
import { UserService } from "@/services/user.service";
import { CustomError } from "@/utils/error";
import { CodeTypeValue } from "@/constants";
import { sendSuccess } from "@/utils/response";
import { UpdateUserType } from "@/types/user.type";

const userService = new UserService()

export const getUserProfileController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = Number(req.params.id)

  const user = await userService.getUserById(userId)
  if (!user) return next(new CustomError('Không tìm thấy người dùng!', 404, CodeTypeValue.USER_NOT_FOUND))
  const { password, ...userWithoutPassword } = user
  return sendSuccess({ 
    res, 
    status: 200, 
    message: 'Lấy thông tin người dùng thành công', 
    data: {
      user: userWithoutPassword
    } 
  })
}

export const updateUserProfileController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = Number(req.userId)
  const updateUserBody: UpdateUserType = { ...req.body }

  const updatedUser = await userService.updateUser(userId, updateUserBody)
  const { password, ...userWithoutPassword } = updatedUser
  return sendSuccess({ 
    res, 
    status: 200, 
    message: 'Lấy thông tin người dùng thành công', 
    data: {
      user: userWithoutPassword
    } 
  })
}

export const getMeController = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.userId as number
  const user = await userService.getUserById(userId)
  return sendSuccess({ 
    res, 
    status: 200, 
    message: 'Lấy thông tin người dùng thành công', 
    data: {
      user: user ? { ...user, password: undefined } : null
    } 
  })
}
