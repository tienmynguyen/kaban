import express from 'express'
import { getMeController, getUserProfileController, updateUserProfileController } from '@/controllers/user.controller'
import { wrapRequestHandler } from '@/utils/handlers'
import { validate } from '@/middlewares/validate.middleware'
import { RequestTargetTypeValue } from '@/constants';
import { UpdateUserBody } from '@/validations/user.validation';
import { accessTokenMiddleware } from '@/middlewares/auth.middleware';

const userRoutes = express.Router()

userRoutes.get('/:id', wrapRequestHandler(getUserProfileController))      
userRoutes.put('/:id', accessTokenMiddleware, validate(UpdateUserBody, RequestTargetTypeValue.body), wrapRequestHandler(updateUserProfileController))
userRoutes.get('/me', accessTokenMiddleware, wrapRequestHandler(getMeController))  

export default userRoutes