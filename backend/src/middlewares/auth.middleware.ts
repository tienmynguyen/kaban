import { RefreshTokenService } from '@/services/refreshToken.service'
import { NextFunction, Request, Response } from 'express'
import { CustomError } from '@/utils/error'
import { verifyAccessToken, verifyRefreshToken } from '@/utils/jwt'
import { CodeTypeValue, TokenType } from '@/constants'
import { UserService } from '@/services/user.service'
import { JsonWebTokenError } from 'jsonwebtoken'

export const accessTokenMiddleware = async (req: Request, _res: Response, next: NextFunction) => {
  const accessToken = req.headers.authorization?.split(' ')[1]
  if (!accessToken) {
    return next(new CustomError('Access token là bắt buộc!', 401, CodeTypeValue.UNAUTHORIZED))
  }
  try {
    const decoded = (await verifyAccessToken(accessToken)) as {
      payload: { userId: number; tokenType: TokenType }
      iat: number
      exp: number
    }
    req.userId = decoded.payload.userId
    return next()
  } catch (err) {
    if ((err as JsonWebTokenError).name === 'TokenExpiredError') {
      return next(new CustomError('Access token đã hết hạn!', 401, CodeTypeValue.TOKEN_EXPIRED))
    } else {
      return next(new CustomError('Access token không hợp lệ!', 401, CodeTypeValue.INVALID_TOKEN))
    }
  }
}

export const refreshTokenMiddleware = async (req: Request, _res: Response, next: NextFunction) => {
  const { refreshToken } = req.body
  if (!refreshToken) {
    return next(new CustomError('Refresh token là bắt buộc!', 401, CodeTypeValue.UNAUTHORIZED))
  }
  try {
    const decoded = (await verifyRefreshToken(refreshToken)) as {
      payload: { userId: number; tokenType: TokenType }
      iat: number
      exp: number
    }
    const refreshTokenService = new RefreshTokenService()
    const tokenInDb = await refreshTokenService.getTokenbyToken(refreshToken)
    if (!tokenInDb) {
      return next(new CustomError('Refresh token không hợp lệ!', 401, CodeTypeValue.UNAUTHORIZED))
    }
    const userService = new UserService()
    const user = await userService.getUserById(decoded.payload.userId)
    if (!user) {
      return next(new CustomError('User không tồn tại!', 404, CodeTypeValue.NOT_FOUND))
    }
    req.userId = decoded.payload.userId
    return next()
  } catch (err) {
    if ((err as JsonWebTokenError).name === 'TokenExpiredError') {
      return next(new CustomError('Refresh token đã hết hạn!', 401, CodeTypeValue.TOKEN_EXPIRED))
    } else {
      return next(new CustomError('Refresh token không hợp lệ!', 401, CodeTypeValue.INVALID_TOKEN))
    }
  }
}
