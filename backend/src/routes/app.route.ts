import { Router } from 'express'
import authRoutes from './auth.route'
import userRoutes from './user.route'
import projectRoutes from './project.route'
const appRoutes: Router = Router()

appRoutes.use('/auth', authRoutes)
appRoutes.use('/users', userRoutes)
appRoutes.use('/projects', projectRoutes)
export default appRoutes
