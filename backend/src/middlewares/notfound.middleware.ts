import { Request, Response } from 'express'
import { sendError } from '@/utils/response'
import { CodeTypeValue } from '@/constants'

export const notFound = (req: Request, res: Response) => {
  sendError({
    res,
    code: CodeTypeValue.NOT_FOUND,
    message: `${req.url} not found!`,
    status: 404
  })
}
