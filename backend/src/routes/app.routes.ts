import { Router } from 'express'
import authRoutes from './auth.routes'
import userRoutes from './user.routes'
const appRoutes: Router = Router()

appRoutes.use('/auth', authRoutes)
appRoutes.use('/users',userRoutes)
export default appRoutes
