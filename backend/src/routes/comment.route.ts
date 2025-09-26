import { Router } from 'express'
import { validate } from '@/middlewares/validate.middleware'
import { RequestTargetTypeValue } from '@/constants'
import { CreateCommentBody, UpdateCommentBody } from '@/validations/comment.validation'
import {
  createCommentController,
  getCommentsByTaskController,
  updateCommentController,
  deleteCommentController
} from '@/controllers/comment.controller'
import { wrapRequestHandler } from '@/utils/handlers'

const commentRoutes = Router({ mergeParams: true })

commentRoutes.get('/', wrapRequestHandler(getCommentsByTaskController))

commentRoutes.post('/', validate(CreateCommentBody, RequestTargetTypeValue.body), wrapRequestHandler(createCommentController))

commentRoutes.put('/:commentId',validate(UpdateCommentBody, RequestTargetTypeValue.body), wrapRequestHandler(updateCommentController))

commentRoutes.delete('/:commentId', wrapRequestHandler(deleteCommentController))

export default commentRoutes
