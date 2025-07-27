import { Router } from 'express'
import { LoginController, LogoutController, RegisterController } from '~/controllers/auth.controllers'
import { validate } from '~/middlewares/validate.middlewares'
import { wrapRequestHandler } from '~/utils/handlers'
import { LoginBody, RegisterBody } from '~/validations/auth.validations'

const authRoutes: Router = Router()

authRoutes.post('/login', validate(LoginBody), wrapRequestHandler(LoginController))
authRoutes.post('/register', validate(RegisterBody), wrapRequestHandler(RegisterController))
authRoutes.post('/logout', LogoutController)

export default authRoutes
