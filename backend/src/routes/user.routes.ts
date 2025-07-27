import express from 'express'
import { getUserProfile, updateUserProfile } from '~/controllers/user.controllers'

const routes = express.Router()

routes.get('/:id', getUserProfile)         // GET /users/:id
routes.put('/:id', updateUserProfile)      // PUT /users/:id

export default routes