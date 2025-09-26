import chalk from 'chalk'
import { NextFunction, Request, Response } from 'express'
import { CodeTypeValue } from '@/constants'
import { ValidateError } from '@/utils/error'
import { sendError } from '@/utils/response'
import jwt from 'jsonwebtoken';
const { JsonWebTokenError } = jwt;
export const defaultErrorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(chalk.red(`Error: ${err.message}`))
  if (err instanceof JsonWebTokenError) {
    sendError({ res: res, code: CodeTypeValue.UNAUTHORIZED, message: err.message, status: 401 })
    return
  }
  if (err instanceof ValidateError) {
    sendError({ res: res, code: err.code, message: err.message, status: err.status, details: err.errors })
    return
  }
  sendError({
    res: res,
    code: err.code ?? CodeTypeValue.INTERNAL_SERVER_ERROR,
    message: err.message ?? 'Internal Server Error',
    status: err.status ?? 500
  })
}
