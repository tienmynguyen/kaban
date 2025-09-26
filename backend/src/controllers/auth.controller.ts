import { NextFunction, Request, Response } from 'express'
import { CodeTypeValue, TokenType, TokenTypeValue } from '@/constants'
import { UserService } from '@/services/user.service'
import { NewUserType } from '@/types/user.type'
import { comparePassword, hashPassword } from '@utils/crypto'
import { CustomError } from '@utils/error'
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '@utils/jwt'
import { LoginBodyType, RegisterBodyType } from '@/validations/auth.validation'
import { RefreshTokenService } from '@/services/refreshToken.service'
import { sendSuccess } from '@/utils/response'
import { NewRefreshTokenType } from '@/types/refreshToken.type'

const userService = new UserService()
const refreshTokenService = new RefreshTokenService()

export const RegisterController = async (req: Request, res: Response, next: NextFunction) => {
  const registerBody: RegisterBodyType = req.body
  const existingUser = await userService.getUserByEmail(registerBody.email)
  if (existingUser) {
    return next(new CustomError('Email đã tồn tại!', 409, CodeTypeValue.EMAIL_ALREADY_EXISTS))
  }

  const { confirmPassword, ...newUser } = registerBody
  const hash: string = await hashPassword(newUser.password)
  const newUserData: NewUserType = { ...newUser, password: hash }
  const user = await userService.createUser(newUserData)
  const { password, ...userWithoutPassword } = user

  return sendSuccess({
    res: res,
    message: 'Đăng ký thành công.',
    status: 201,
    data: {
      user: userWithoutPassword
    }
  })
}

export const LoginController = async (req: Request, res: Response, next: NextFunction) => {
  const loginBody: LoginBodyType = req.body
  const user = await userService.getUserByEmail(loginBody.email)
  if (!user) {
    return next(new CustomError('Email không tồn tại!', 404, CodeTypeValue.EMAIL_NOT_FOUND))
  }

  const isPasswordMatch = await comparePassword(loginBody.password, user.password)
  if (!isPasswordMatch) {
    return next(new CustomError('Email hoặc mật khẩu không đúng!', 401, CodeTypeValue.PASSWORD_MISMATCH))
  }
  const [accessToken, refreshToken] = await Promise.all([
    signAccessToken({ payload: { userId: user.id, tokenType: TokenTypeValue.ACCESS_TOKEN } }),
    signRefreshToken({ payload: { userId: user.id, tokenType: TokenTypeValue.REFRESH_TOKEN } })
  ])

  const { password, ...userWithoutPassword } = user
  const newRefreshToken: NewRefreshTokenType = { token: refreshToken, userId: user.id }
  await refreshTokenService.createRefreshToken(newRefreshToken)

  return sendSuccess({
    res: res,
    message: 'Đăng nhập thành công',
    status: 200,
    data: {
      user: userWithoutPassword,
      accessToken: accessToken,
      refreshToken: refreshToken
    }
  })
}

export const LogoutController = async (req: Request, res: Response, next: NextFunction) => {
  const { refreshToken } = req.body
  const refreshTokenDelete = await refreshTokenService.deleteRefreshToken(refreshToken)
  if (!refreshTokenDelete) {
    return next(
      new CustomError('Phiên làm việc không hợp lệ hoặc đã hết hạn!', 401, CodeTypeValue.INVALID_REFRESH_TOKEN)
    )
  }
  return sendSuccess({
    res: res,
    message: 'Đăng xuất thành công',
    status: 200
  })
}

export const refreshAccessTokenController = async (req: Request, res: Response, next: NextFunction) => {
  const { refreshToken } = req.body

  const decoded = (await verifyRefreshToken(refreshToken)) as {
    payload: { userId: number; tokenType: TokenType }
    iat: number
    exp: number
  }
  const now = Math.floor(Date.now() / 1000)
  const exp = decoded.exp
  const secondsLeft = exp - now
  if (secondsLeft <= 0) {
    return next(new CustomError('Refresh token đã hết hạn!', 401, CodeTypeValue.TOKEN_EXPIRED))
  }
  const [newAccessToken, newRefreshToken] = await Promise.all([
    signAccessToken({ payload: { userId: decoded.payload.userId, tokenType: TokenTypeValue.ACCESS_TOKEN } }),
    signRefreshToken(
      { payload: { userId: decoded.payload.userId, tokenType: TokenTypeValue.REFRESH_TOKEN } },
      { expiresIn: secondsLeft }
    )
  ])

  await refreshTokenService.deleteRefreshToken(refreshToken)
  await refreshTokenService.createRefreshToken({token: newRefreshToken, userId: decoded.payload.userId})
  
  return sendSuccess({
    res: res,
    message: 'Tạo mới token thành công',
    status: 200,
    data: {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    }
  })
}