import { Router } from 'express'
import { LoginController, LogoutController, refreshAccessTokenController, RegisterController } from '@/controllers/auth.controller'
import { validate } from '@/middlewares/validate.middleware'
import { wrapRequestHandler } from '@utils/handlers'
import { LoginBody, LogoutBody, RegisterBody } from '@/validations/auth.validation'
import { RequestTargetTypeValue } from '@/constants'
import { accessTokenMiddleware, refreshTokenMiddleware } from '@/middlewares/auth.middleware'

const authRoutes: Router = Router()

authRoutes.post(
  '/register',
  validate(RegisterBody, RequestTargetTypeValue.body),
  wrapRequestHandler(RegisterController)
)

authRoutes.post(
  '/login', 
  validate(LoginBody, RequestTargetTypeValue.body), 
  wrapRequestHandler(LoginController)
)

authRoutes.post(
  '/logout',
  accessTokenMiddleware,
  validate(LogoutBody, RequestTargetTypeValue.body),
  refreshTokenMiddleware,
  wrapRequestHandler(LogoutController)
)

authRoutes.post(
  '/access-token', 
  refreshTokenMiddleware, 
  wrapRequestHandler(refreshAccessTokenController)
)

export default authRoutes
