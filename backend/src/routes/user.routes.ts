import express from 'express'
import { getUserProfileController, updateUserProfileController } from '~/controllers/user.controllers'

const routes = express.Router()

routes.get('/:id', getUserProfileController)         // GET /users/:id
routes.put('/:id', updateUserProfileController)      // PUT /users/:id

export default routes